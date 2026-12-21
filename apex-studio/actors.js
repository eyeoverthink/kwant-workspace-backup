// actors.js — rigged actors: real skeletons, real animation clips, real morph targets.
// Extraction from the viral-shorts method: viral shorts use rigged characters
// (Mixamo-class) whose motion is real animation data, not procedural poses.
// These GLBs are Vaughn's own ecosystem rigs (Fraymus-Mender auditions):
// 163-joint skeletons, Oculus-standard viseme morphs, baked performances.
// Honest labels throughout: what plays is real clip data; what does not exist yet
// (retargeting, Mixamo import) is documented, not faked.

import * as THREE from "/vendor/three.module.min.js";
import { GLTFLoader } from "/vendor/GLTFLoader.js";

const loader = new GLTFLoader();

export const KNOWN_ACTORS = [
  { id: "courier", url: "/assets/actors/courier.glb", label: "The Courier", note: "baked performance embedded" },
  { id: "tech", url: "/assets/actors/tech.glb", label: "The Tech", note: "baked performance embedded" },
  { id: "june", url: "/assets/actors/june-vale.glb", label: "June Vale", note: "163-joint rig, 14 visemes — no embedded clips" },
  { id: "tomas", url: "/assets/actors/tomas-reed.glb", label: "Tomas Reed", note: "163-joint rig, 14 visemes — no embedded clips" },
];

export function loadActor(scene, url, opts = {}) {
  return new Promise((resolve, reject) => {
    loader.load(url, (gltf) => {
      const root = gltf.scene;
      root.name = "actor-" + (opts.id ?? url);

      // measure honestly, normalize to human scale
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      box.getSize(size);
      const rawH = size.y;
      const targetH = opts.height ?? 1.7;
      if (rawH > 0.01 && Math.abs(rawH - targetH) / targetH > 0.25) {
        const s = targetH / rawH;
        root.scale.setScalar(s);
      }
      // feet on the floor
      const box2 = new THREE.Box3().setFromObject(root);
      root.position.y -= box2.min.y;

      root.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.frustumCulled = false; } });
      scene.add(root);

      // the animation truth: real clips, honestly enumerated
      const mixer = new THREE.AnimationMixer(root);
      const clips = (gltf.animations ?? []).map(c => ({ name: c.name, duration: +c.duration.toFixed(2), clip: c }));
      let active = null;

      // skeleton census
      const bones = [];
      const morphMeshes = [];
      root.traverse((n) => {
        if (n.isBone) bones.push(n.name);
        if (n.isSkinnedMesh && n.morphTargetDictionary) {
          morphMeshes.push({ mesh: n.name, targets: Object.keys(n.morphTargetDictionary), node: n });
        }
      });

      const actor = {
        root, mixer, clips, bones, morphMeshes,
        id: opts.id ?? url,
        isActor: true,
        play(clipName, fade = 0.25) {
          const found = clips.find(c => c.name === clipName) ?? clips[0];
          if (!found) return null;
          const action = mixer.clipAction(found.clip);
          action.reset();
          if (active && active !== action) {
            active.crossFadeTo(action, fade, false);
          }
          action.play();
          active = action;
          return found.name;
        },
        stop() { if (active) active.stop(); active = null; },
        setMorph(name, value) {
          for (const mm of morphMeshes) {
            const idx = mm.node.morphTargetDictionary[name];
            if (idx != null) mm.node.morphTargetInfluences[idx] = value;
          }
        },
        getMorphs() {
          const all = new Set();
          for (const mm of morphMeshes) for (const t of mm.targets) all.add(t);
          return [...all];
        },
        update(dt) { mixer.update(dt); },
      };
      resolve(actor);
    }, undefined, (err) => reject(err));
  });
}
