"""Patch footer instrText (ROMAN/arabic) + hapus pgNumType kosong — kompatibilitas WPS (toc.md)."""
import zipfile, shutil, re, os

SRC = "/home/z/my-project/download/GConsultant_Blueprint_Nomor_Satu_Dunia.docx"
TMP = SRC + ".tmp"

zin = zipfile.ZipFile(SRC, "r")
names = zin.namelist()

# Petakan footer ke seksi: urutan footer relasinya mengikuti urutan seksi di document.xml
doc_xml = zin.read("word/document.xml").decode("utf-8")

# Urutan <w:footerReference> di document.xml = footer seksi daftar isi (Romawi) lalu isi (Arab)
footer_refs = re.findall(r'<w:footerReference[^>]*r:id="(rId\d+)"[^>]*/>', doc_xml)
rels = zin.read("word/_rels/document.xml.rels").decode("utf-8")
rid_to_file = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="(footer\d+\.xml)"', rels))

roman_footers = [rid_to_file[r] for r in footer_refs if r in rid_to_file]  # urutan kemunculan
print("Footer yang ditemukan (urutan seksi):", roman_footers)

out_files = {}
for name in names:
    data = zin.read(name)
    if name == "word/document.xml":
        # hapus pgNumType kosong (bug docx-js membingungkan WPS)
        data = data.replace(b"<w:pgNumType/>", b"")
        xml = data.decode("utf-8")
        # hapus entri artifak docx-js: hyperlink pertama di paragraf field TOC
        # (muncul setelah fldChar separate, tanpa nomor halaman -> duplikat di render)
        xml = re.sub(
            r'(w:fldCharType="separate"/></w:r>)<w:hyperlink[^>]*>.*?</w:hyperlink>',
            r"\1",
            xml, count=1, flags=re.S)
        data = xml.encode("utf-8")
    base = name.replace("word/", "")
    if base in roman_footers:
        idx = roman_footers.index(base)
        fmt = "ROMAN" if idx == 0 else "arabic"
        xml = data.decode("utf-8")
        xml = re.sub(
            r'(<w:instrText[^>]*>)\s*PAGE\s*(</w:instrText>)',
            rf'\1 PAGE \\* {fmt} \\* MERGEFORMAT \2',
            xml)
        data = xml.encode("utf-8")
        print(f"  {base} -> \\* {fmt}")
    out_files[name] = data
zin.close()

zout = zipfile.ZipFile(TMP, "w", zipfile.ZIP_DEFLATED)
for name, data in out_files.items():
    zout.writestr(name, data)
zout.close()
shutil.move(TMP, SRC)
print("Patch selesai:", SRC, os.path.getsize(SRC), "bytes")
