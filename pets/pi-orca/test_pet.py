"""Offline acceptance tests for the real, generated Pi artifact."""
import io
import json
from pathlib import Path
import tempfile
import unittest
import zipfile

from PIL import Image
import build_pet as b


class PetTests(unittest.TestCase):
    def setUp(self):
        self.path = b.HERE / "Pi.codex-pet"
        self.manifest = json.loads((self.path / "pet.json").read_bytes())
        with Image.open(self.path / "spritesheet.webp") as decoded:
            self.sheet = decoded.convert("RGBA")

    def test_pinned_art(self):
        self.assertEqual(b.sha256(b.ATLAS.read_bytes()), b.ATLAS_SHA)

    def test_orca_layout(self):
        self.assertEqual(self.manifest["frame"], {"width":192,"height":208})
        self.assertEqual(self.sheet.size, (1536,1872))
        self.assertEqual(self.manifest["defaultAnimation"], "idle")
        self.assertEqual(list(self.manifest["animations"]), list(b.ROWS))
        self.assertLess((self.path/"pet.json").stat().st_size, 64*1024)
        self.assertLess((self.path/"spritesheet.webp").stat().st_size, 64*1024*1024)

    def test_all_animation_cells_have_visible_art_and_transparent_guard(self):
        for row, (name, anim) in enumerate(self.manifest["animations"].items()):
            self.assertEqual(anim["row"], row)
            self.assertEqual(len(anim["frameDurationsMs"]), anim["frames"])
            self.assertTrue(all(0<x<=60000 for x in anim["frameDurationsMs"]))
            active=[]
            for c in range(b.COLS):
                cell=self.sheet.crop((c*b.FW,row*b.FH,(c+1)*b.FW,(row+1)*b.FH))
                alpha=cell.getchannel("A")
                if c<anim["frames"]:
                    box=alpha.getbbox()
                    self.assertIsNotNone(box, (name,c))
                    self.assertTrue(0<box[0]<box[2]<b.FW, (name,c,box))
                    self.assertTrue(0<box[1]<box[3]<b.FH, (name,c,box))
                    self.assertGreater(sum(v>0 for v in alpha.get_flattened_data()),5000)
                    active.append(b.sha256(cell.tobytes()))
                else:
                    self.assertIsNone(alpha.getbbox(), (name,c))
            self.assertGreater(len(set(active)),1,name)

    def test_exact_visible_pixel_identity_to_compiler(self):
        with Image.open(b.ATLAS) as atlas:
            expected, manifest=b.render(atlas)
        self.assertEqual(manifest,self.manifest)
        self.assertEqual(expected.tobytes(),self.sheet.tobytes())

    def test_state_marks_are_shape_distinct(self):
        cells={}
        for name in ("idle","waiting","review","running","failed"):
            row=self.manifest["animations"][name]["row"]
            crop=self.sheet.crop((68,row*b.FH+177,124,row*b.FH+203))
            cells[name]=b.sha256(crop.tobytes())
        self.assertEqual(len(set(cells.values())),len(cells))

    def test_zip_is_exact_and_contains_only_importable_bundle(self):
        with zipfile.ZipFile(b.HERE/"Pi-Orca-Pet.zip") as z:
            self.assertEqual(z.namelist(),["Pi.codex-pet/pet.json","Pi.codex-pet/spritesheet.webp"])
            self.assertIsNone(z.testzip())
            for n in z.namelist():
                self.assertEqual(z.read(n),(b.HERE/n).read_bytes())

    def test_rebuild_exact(self):
        with tempfile.TemporaryDirectory() as d:
            hashes=b.build(b.ATLAS,Path(d))
            for name, digest in hashes.items():
                self.assertEqual(b.sha256((b.HERE/name).read_bytes()),digest,name)

    def test_unpinned_art_rejected_without_writes(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            fake=root/"fake.png"
            fake.write_bytes(b"wrong atlas")
            with self.assertRaisesRegex(ValueError,"SHA-256 mismatch"):
                b.build(fake,root/"out")
            self.assertFalse((root/"out").exists())


if __name__=="__main__":
    unittest.main()
