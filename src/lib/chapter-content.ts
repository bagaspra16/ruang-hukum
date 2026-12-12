export function buildRichChapterContent(
  title: string,
  description: string,
  baseBody: string,
  moduleTitle: string,
  lang: 'id' | 'en'
): string {
  const isId = lang === 'id';

  if (isId) {
    return `## 1. Pendahuluan & Konteks Materi

${description}

Dalam modul **${moduleTitle}**, pembahasan mengenai **${title}** merupakan fondasi penting bagi mahasiswa hukum maupun masyarakat umum untuk memahami bagaimana norma hukum bekerja secara nyata di dalam masyarakat.

---

## 2. Penjelasan Mendalam & Konsep Utama

${baseBody}

Secara teoritis maupun praktis, pemahaman terhadap **${title}** tidak dapat dilepaskan dari tiga nilai dasar hukum menurut Gustav Radbruch, yaitu:
- **Kepastian Hukum (Rechtssicherheit):** Aturan hukum harus jelas, tertulis, dan dapat diprediksi penerapannya agar masyarakat mengetahui hak dan kewajibannya.
- **Keadilan (Gerechtigkeit):** Penerapan norma hukum wajib memperlakukan setiap subjek hukum secara proporsional dan setara di hadapan hukum (*equality before the law*).
- **Kemanfaatan (Zweckmäßigkeit):** Hukum harus menghadirkan ketertiban, perlindungan hak asasi, serta kemaslahatan sosial bagi masyarakat luas.

---

## 3. Terminologi & Asas Hukum Relevan

- **Subjek Hukum (*Rechtssubject*):** Setiap pihak yang dapat menyandang hak dan kewajiban hukum, baik orang perorangan (*natuurlijk persoon*) maupun badan hukum (*rechtspersoon*).
- **Asas *Lex Superior Derogat Legi Inferiori*:** Peraturan perundang-undangan yang lebih tinggi tingkatannya mengesampingkan peraturan yang lebih rendah.
- **Asas *Lex Specialis Derogat Legi Generali*:** Aturan hukum yang bersifat khusus mengesampingkan aturan hukum yang bersifat umum.
- **Asas *Lex Posterior Derogat Legi Priori*:** Peraturan yang lebih baru mengesampingkan peraturan lama yang mengatur hal yang sama.

---

## 4. Ilustrasi Kasus & Penerapan Praktis

> **Studi Kasus Singkat:** Apabila terjadi perselisihan antara dua pihak mengenai penafsiran suatu ketentuan dalam **${title}**, langkah pertama yang dilakukan oleh praktisi hukum adalah mengidentifikasi **fakta hukum** yang relevan, kemudian mencocokkannya dengan **norma hukum** yang berlaku (*subsumsi*).

Dalam praktik peradilan maupun konsultasi hukum:
1. Identifikasi peristiwa hukum dan para pihak yang terlibat.
2. Tentukan sumber hukum primer (undang-undang, peraturan pemerintah, atau putusan pengadilan) yang paling relevan.
3. Analisis apakah terdapat pengecualian hukum, alasan pembenar, atau ketentuan khusus yang berlaku.
4. Tarik kesimpulan hukum yang objektif, terstruktur, dan dapat dipertanggungjawabkan berdasarkan dasar hukum yang sah.

---

## 5. Dasar Hukum & Referensi Utama

- **Undang-Undang Dasar Negara Republik Indonesia Tahun 1945** (khususnya ketentuan mengenai negara hukum dan jaminan hak konstitusional).
- **UU No. 12 Tahun 2011** tentang Pembentukan Peraturan Perundang-undangan (beserta perubahannya).
- **Kitab Undang-Undang Hukum Pidana (KUHP)** & **Kitab Undang-Undang Hukum Perdata (KUHPerdata)** sesuai konteks materi.
- Doktrin serta yurisprudensi Mahkamah Agung dan Mahkamah Konstitusi Republik Indonesia.`;
  }

  return `## 1. Chapter Introduction & Context

${description}

Within **${moduleTitle}**, understanding **${title}** is essential for law students and general learners alike to grasp how legal norms operate in real-world institutions and everyday disputes.

---

## 2. In-Depth Explanation & Core Concepts

${baseBody}

In both legal theory and practice, **${title}** is closely tied to Gustav Radbruch's three fundamental values of law:
- **Legal Certainty (*Rechtssicherheit*):** Legal rules must be clear, accessible, and predictable so individuals know their rights and obligations.
- **Justice (*Gerechtigkeit*):** Legal norms must treat all legal subjects fairly and proportionally under the principle of *equality before the law*.
- **Utility (*Zweckmäßigkeit*):** Law should promote social order, protect fundamental rights, and serve the public interest.

---

## 3. Key Legal Terminology & Principles

- **Legal Subject (*Rechtssubject*):** Any entity capable of holding legal rights and obligations, including natural persons and legal entities (corporations, foundations).
- ***Lex Superior Derogat Legi Inferiori*:** Higher-ranking legislation overrides lower-ranking legislation.
- ***Lex Specialis Derogat Legi Generali*:** Specific legal provisions prevail over general legal provisions.
- ***Lex Posterior Derogat Legi Priori*:** A newer statute overrides an older statute governing the same subject matter.

---

## 4. Practical Example & Case Illustration

> **Case Illustration:** When a dispute arises regarding the interpretation of **${title}**, legal practitioners first identify the relevant **legal facts**, then match those facts against the applicable **legal norms** (*subsumption*).

In practical legal analysis:
1. Identify the legal event and the legal subjects involved.
2. Locate the primary sources of law (statutes, regulations, or binding court precedents).
3. Examine whether any statutory exceptions, defenses, or special rules apply.
4. Formulate an objective, well-reasoned legal conclusion grounded in verifiable authority.

---

## 5. Relevant Legal References

- **The 1945 Constitution of the Republic of Indonesia** (constitutional foundations and rule of law).
- **Law No. 12 of 2011** on the Formation of Legislation (and its amendments).
- **Indonesian Criminal Code (KUHP)** & **Civil Code (KUHPerdata)** as applicable.
- Established legal doctrine and decisions of the Supreme Court and Constitutional Court.`;
}
