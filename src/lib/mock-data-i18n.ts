/**
 * Bilingual content data for Ruang Hukum.
 * Returns the same data structure as mock-data.ts but in the selected language.
 * Identical keys, different text values.
 */
import { Lang } from './translations';

// ─── Module Titles & Descriptions ────────────────────────────────────────────

export const moduleContent: Record<Lang, Array<{
  id: string;
  title: string;
  slug: string;
  description: string;
  total_chapters: number;
  estimated_duration: string;
  icon: string;
  image: string;
}>> = {
  en: [
    {
      id: '1', slug: 'legal-science', icon: 'Scale',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80',
      title: 'Introduction to Legal Science (PIH)',
      description: 'Comprehensive study of legal science, social norms, legal concepts, sources of law, systems, and enforcement.',
      total_chapters: 7, estimated_duration: '6-7 hours',
    },
    {
      id: '2', slug: 'introduction-to-law', icon: 'BookOpen',
      image: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&q=80',
      title: 'Introduction to Law',
      description: 'Learn the basics and general concepts of law.',
      total_chapters: 4, estimated_duration: '3-4 hours',
    },
    {
      id: '3', slug: 'criminal-law', icon: 'Shield',
      image: 'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?w=400&q=80',
      title: 'Criminal Law',
      description: 'Understand the elements, procedures, and types of criminal law.',
      total_chapters: 4, estimated_duration: '4-5 hours',
    },
    {
      id: '4', slug: 'legal-clinic', icon: 'Users',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80',
      title: 'Legal Clinic',
      description: 'Gain practical knowledge through real case studies and clinics.',
      total_chapters: 4, estimated_duration: '3-4 hours',
    },
    {
      id: '5', slug: 'legal-reasoning', icon: 'Search',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80',
      title: 'Legal Reasoning & Research Methodology',
      description: 'Develop analytical and research skills in law.',
      total_chapters: 4, estimated_duration: '4-5 hours',
    },
    {
      id: '6', slug: 'career-preparation', icon: 'Briefcase',
      image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&q=80',
      title: 'Legal Industry & Career Preparation',
      description: 'Learn about the legal industry, career paths, and professional skills.',
      total_chapters: 4, estimated_duration: '3-4 hours',
    },
  ],
  id: [
    {
      id: '1', slug: 'legal-science', icon: 'Scale',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80',
      title: 'Pengantar Ilmu Hukum (PIH)',
      description: 'Pengantar dan ruang lingkup ilmu hukum, norma & kaidah sosial, karakteristik, konsep dasar, sumber hukum, asas, sistem, dan penegakan hukum.',
      total_chapters: 7, estimated_duration: '6-7 jam',
    },
    {
      id: '2', slug: 'introduction-to-law', icon: 'BookOpen',
      image: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&q=80',
      title: 'Pengantar Hukum',
      description: 'Pelajari dasar-dasar dan konsep umum hukum.',
      total_chapters: 4, estimated_duration: '3-4 jam',
    },
    {
      id: '3', slug: 'criminal-law', icon: 'Shield',
      image: 'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?w=400&q=80',
      title: 'Hukum Pidana',
      description: 'Pahami unsur-unsur, prosedur, dan jenis-jenis hukum pidana.',
      total_chapters: 4, estimated_duration: '4-5 jam',
    },
    {
      id: '4', slug: 'legal-clinic', icon: 'Users',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80',
      title: 'Klinik Hukum',
      description: 'Dapatkan pengetahuan praktis melalui studi kasus nyata dan klinik hukum.',
      total_chapters: 4, estimated_duration: '3-4 jam',
    },
    {
      id: '5', slug: 'legal-reasoning', icon: 'Search',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80',
      title: 'Penalaran Hukum & Metodologi Penelitian',
      description: 'Kembangkan kemampuan analitis dan penelitian di bidang hukum.',
      total_chapters: 4, estimated_duration: '4-5 jam',
    },
    {
      id: '6', slug: 'career-preparation', icon: 'Briefcase',
      image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&q=80',
      title: 'Industri Hukum & Persiapan Karier',
      description: 'Pelajari industri hukum, jalur karier, dan keterampilan profesional.',
      total_chapters: 4, estimated_duration: '3-4 jam',
    },
  ],
};

// ─── Quiz Content ─────────────────────────────────────────────────────────────

type QuizQuestion = {
  id: string; module_id: string; question: string;
  options: { key: string; text: string }[];
  correct_answer: string;
};

export const quizContent: Record<Lang, Record<string, QuizQuestion[]>> = {
  en: {
    'legal-science': [
      { id: 'q1', module_id: '1', question: 'What is the main purpose of legal science?', options: [{ key: 'A', text: 'To study and analyze the rules, principles, and concepts of law.' }, { key: 'B', text: 'To practice law in the courtroom.' }, { key: 'C', text: 'To enforce legal decisions.' }, { key: 'D', text: 'To focus on criminal punishment.' }], correct_answer: 'A' },
      { id: 'q2', module_id: '1', question: 'Which of the following is a primary source of law?', options: [{ key: 'A', text: 'Legal textbooks' }, { key: 'B', text: 'Law journal articles' }, { key: 'C', text: 'Constitutional provisions' }, { key: 'D', text: 'Legal dictionaries' }], correct_answer: 'C' },
      { id: 'q3', module_id: '1', question: 'What distinguishes normative methods from empirical methods in legal research?', options: [{ key: 'A', text: 'Normative methods focus on what the law is in reality.' }, { key: 'B', text: 'Normative methods focus on what the law ought to be.' }, { key: 'C', text: 'Empirical methods are based on legal principles.' }, { key: 'D', text: 'There is no difference between the two.' }], correct_answer: 'B' },
      { id: 'q4', module_id: '1', question: 'Which concept refers to the body of rules that govern a community?', options: [{ key: 'A', text: 'Justice' }, { key: 'B', text: 'Ethics' }, { key: 'C', text: 'Law' }, { key: 'D', text: 'Morality' }], correct_answer: 'C' },
      { id: 'q5', module_id: '1', question: 'Legal science is primarily concerned with:', options: [{ key: 'A', text: 'The philosophical basis of punishment.' }, { key: 'B', text: 'Systematic study of law as a set of norms and rules.' }, { key: 'C', text: 'The history of ancient civilizations.' }, { key: 'D', text: 'Economic theories of market behavior.' }], correct_answer: 'B' },
    ],
    'introduction-to-law': [
      { id: 'itl-q1', module_id: '2', question: 'What is the primary function of law in society?', options: [{ key: 'A', text: 'To generate government revenue' }, { key: 'B', text: 'To maintain order and protect individual rights' }, { key: 'C', text: 'To promote economic growth exclusively' }, { key: 'D', text: 'To control religious practices' }], correct_answer: 'B' },
      { id: 'itl-q2', module_id: '2', question: 'Common law systems are primarily based on:', options: [{ key: 'A', text: 'Written codes and statutes only' }, { key: 'B', text: 'Religious texts' }, { key: 'C', text: 'Judicial precedents and case law' }, { key: 'D', text: 'International treaties exclusively' }], correct_answer: 'C' },
      { id: 'itl-q3', module_id: '2', question: 'Which term refers to the principle that no one is above the law?', options: [{ key: 'A', text: 'Judicial review' }, { key: 'B', text: 'Rule of Law' }, { key: 'C', text: 'Separation of powers' }, { key: 'D', text: 'Due process' }], correct_answer: 'B' },
      { id: 'itl-q4', module_id: '2', question: 'What distinguishes public law from private law?', options: [{ key: 'A', text: 'Public law involves relationships between private individuals' }, { key: 'B', text: 'Private law is more important than public law' }, { key: 'C', text: 'Public law governs relationships between individuals and the state' }, { key: 'D', text: 'There is no meaningful distinction' }], correct_answer: 'C' },
      { id: 'itl-q5', module_id: '2', question: 'Which of the following is an example of substantive law?', options: [{ key: 'A', text: 'Rules of evidence' }, { key: 'B', text: 'Court procedures' }, { key: 'C', text: 'The elements of a crime' }, { key: 'D', text: 'Filing deadlines' }], correct_answer: 'C' },
    ],
    'criminal-law': [
      { id: 'cl-q1', module_id: '3', question: 'What are the two main elements of a crime?', options: [{ key: 'A', text: 'Motive and opportunity' }, { key: 'B', text: 'Actus reus and mens rea' }, { key: 'C', text: 'Evidence and witnesses' }, { key: 'D', text: 'Arrest and conviction' }], correct_answer: 'B' },
      { id: 'cl-q2', module_id: '3', question: '"Mens rea" in criminal law refers to:', options: [{ key: 'A', text: 'The physical act of committing a crime' }, { key: 'B', text: 'The guilty mind or criminal intent' }, { key: 'C', text: "The victim's testimony" }, { key: 'D', text: 'The punishment prescribed by law' }], correct_answer: 'B' },
      { id: 'cl-q3', module_id: '3', question: 'Which standard of proof applies in criminal cases?', options: [{ key: 'A', text: 'Preponderance of evidence' }, { key: 'B', text: 'Clear and convincing evidence' }, { key: 'C', text: 'Beyond reasonable doubt' }, { key: 'D', text: 'Probable cause' }], correct_answer: 'C' },
      { id: 'cl-q4', module_id: '3', question: 'Which of the following is a valid defense in criminal law?', options: [{ key: 'A', text: 'Self-defense' }, { key: 'B', text: 'Poverty' }, { key: 'C', text: 'Peer pressure' }, { key: 'D', text: 'Ignorance of the law' }], correct_answer: 'A' },
      { id: 'cl-q5', module_id: '3', question: 'What is the purpose of criminal sanctions?', options: [{ key: 'A', text: 'Only to rehabilitate offenders' }, { key: 'B', text: 'Only to compensate victims' }, { key: 'C', text: 'To deter, punish, and rehabilitate' }, { key: 'D', text: 'Only to protect law enforcement officers' }], correct_answer: 'C' },
    ],
    'legal-clinic': [
      { id: 'lc-q1', module_id: '4', question: 'What is the primary purpose of a legal clinic?', options: [{ key: 'A', text: 'To provide theoretical lectures only' }, { key: 'B', text: 'To give students hands-on legal experience with real clients' }, { key: 'C', text: 'To conduct only mock trials' }, { key: 'D', text: 'To grade students on written exams' }], correct_answer: 'B' },
      { id: 'lc-q2', module_id: '4', question: 'The IRAC method in legal analysis stands for:', options: [{ key: 'A', text: 'Issue, Research, Analysis, Conclusion' }, { key: 'B', text: 'Introduction, Rule, Application, Citation' }, { key: 'C', text: 'Issue, Rule, Application, Conclusion' }, { key: 'D', text: 'Inquiry, Reasoning, Argument, Court' }], correct_answer: 'C' },
      { id: 'lc-q3', module_id: '4', question: 'Effective client counseling requires:', options: [{ key: 'A', text: 'Immediately providing legal opinions without listening' }, { key: 'B', text: 'Active listening, empathy, and clear communication' }, { key: 'C', text: 'Only discussing fees' }, { key: 'D', text: 'Avoiding emotional engagement' }], correct_answer: 'B' },
      { id: 'lc-q4', module_id: '4', question: 'Legal documentation must prioritize:', options: [{ key: 'A', text: 'Length and verbosity' }, { key: 'B', text: 'Persuasive rhetoric only' }, { key: 'C', text: 'Precision, clarity, and structure' }, { key: 'D', text: 'Informal language' }], correct_answer: 'C' },
      { id: 'lc-q5', module_id: '4', question: 'Case analysis begins with identifying:', options: [{ key: 'A', text: 'The judge\'s personal opinion' }, { key: 'B', text: 'The client\'s emotional state' }, { key: 'C', text: 'Key facts and legal issues' }, { key: 'D', text: 'The court fees' }], correct_answer: 'C' },
    ],
    'legal-reasoning': [
      { id: 'lr-q1', module_id: '5', question: 'Deductive legal reasoning moves from:', options: [{ key: 'A', text: 'Specific cases to general principles' }, { key: 'B', text: 'General rules to specific conclusions' }, { key: 'C', text: 'Opinions to facts' }, { key: 'D', text: 'Evidence to testimony' }], correct_answer: 'B' },
      { id: 'lr-q2', module_id: '5', question: 'Analogical reasoning in law is used when:', options: [{ key: 'A', text: 'A written statute directly applies' }, { key: 'B', text: 'No direct precedent exists and similar cases guide the decision' }, { key: 'C', text: 'The judge dismisses all prior cases' }, { key: 'D', text: 'International law overrides domestic law' }], correct_answer: 'B' },
      { id: 'lr-q3', module_id: '5', question: 'Inductive reasoning in law builds:', options: [{ key: 'A', text: 'Specific case outcomes from statutes' }, { key: 'B', text: 'General legal principles from specific case patterns' }, { key: 'C', text: 'Constitutional amendments' }, { key: 'D', text: 'Criminal charges' }], correct_answer: 'B' },
      { id: 'lr-q4', module_id: '5', question: 'A primary source for legal research is:', options: [{ key: 'A', text: 'A legal textbook summary' }, { key: 'B', text: 'A law review article' }, { key: 'C', text: 'A court judgment or statute' }, { key: 'D', text: 'A legal dictionary' }], correct_answer: 'C' },
      { id: 'lr-q5', module_id: '5', question: 'The syllogistic approach in legal analysis involves:', options: [{ key: 'A', text: 'Asking the jury for guidance' }, { key: 'B', text: 'Stating a rule, applying it to facts, then concluding' }, { key: 'C', text: 'Ignoring existing case law' }, { key: 'D', text: 'Appealing to public opinion' }], correct_answer: 'B' },
    ],
    'career-preparation': [
      { id: 'cp-q1', module_id: '6', question: 'Which of the following is NOT a typical career path in law?', options: [{ key: 'A', text: 'Private law firm associate' }, { key: 'B', text: 'Government prosecutor' }, { key: 'C', text: 'Software engineer' }, { key: 'D', text: 'Corporate counsel' }], correct_answer: 'C' },
      { id: 'cp-q2', module_id: '6', question: 'Professional ethics in law requires:', options: [{ key: 'A', text: 'Sharing client secrets when convenient' }, { key: 'B', text: 'Confidentiality, competence, and candor' }, { key: 'C', text: 'Prioritizing fees over client interests' }, { key: 'D', text: 'Avoiding all court appearances' }], correct_answer: 'B' },
      { id: 'cp-q3', module_id: '6', question: 'Networking in the legal profession is important because:', options: [{ key: 'A', text: 'It is the only way to pass the bar exam' }, { key: 'B', text: 'Connections lead to opportunities and mentorship' }, { key: 'C', text: 'It replaces the need for legal skills' }, { key: 'D', text: 'It guarantees a high salary' }], correct_answer: 'B' },
      { id: 'cp-q4', module_id: '6', question: 'Which sector employs lawyers to represent government interests?', options: [{ key: 'A', text: 'Private practice' }, { key: 'B', text: 'Corporate legal departments' }, { key: 'C', text: 'Government/public sector' }, { key: 'D', text: 'NGOs only' }], correct_answer: 'C' },
      { id: 'cp-q5', module_id: '6', question: 'Continuing legal education (CLE) is required to:', options: [{ key: 'A', text: 'Re-take the law school entrance exam' }, { key: 'B', text: 'Maintain professional competence and license' }, { key: 'C', text: 'Change practice areas without any study' }, { key: 'D', text: 'Avoid paying taxes' }], correct_answer: 'B' },
    ],
  },
  id: {
    'legal-science': [
      { id: 'q1', module_id: '1', question: 'Apa tujuan utama ilmu hukum?', options: [{ key: 'A', text: 'Mempelajari dan menganalisis aturan, prinsip, dan konsep hukum.' }, { key: 'B', text: 'Berpraktik hukum di pengadilan.' }, { key: 'C', text: 'Menegakkan putusan hukum.' }, { key: 'D', text: 'Berfokus pada hukuman pidana.' }], correct_answer: 'A' },
      { id: 'q2', module_id: '1', question: 'Manakah di bawah ini yang merupakan sumber hukum primer?', options: [{ key: 'A', text: 'Buku teks hukum' }, { key: 'B', text: 'Artikel jurnal hukum' }, { key: 'C', text: 'Ketentuan konstitusional' }, { key: 'D', text: 'Kamus hukum' }], correct_answer: 'C' },
      { id: 'q3', module_id: '1', question: 'Apa yang membedakan metode normatif dari metode empiris dalam penelitian hukum?', options: [{ key: 'A', text: 'Metode normatif berfokus pada apa yang menjadi hukum dalam kenyataan.' }, { key: 'B', text: 'Metode normatif berfokus pada bagaimana seharusnya hukum itu.' }, { key: 'C', text: 'Metode empiris didasarkan pada prinsip-prinsip hukum.' }, { key: 'D', text: 'Tidak ada perbedaan antara keduanya.' }], correct_answer: 'B' },
      { id: 'q4', module_id: '1', question: 'Konsep manakah yang merujuk pada seperangkat aturan yang mengatur suatu masyarakat?', options: [{ key: 'A', text: 'Keadilan' }, { key: 'B', text: 'Etika' }, { key: 'C', text: 'Hukum' }, { key: 'D', text: 'Moralitas' }], correct_answer: 'C' },
      { id: 'q5', module_id: '1', question: 'Ilmu hukum terutama berkaitan dengan:', options: [{ key: 'A', text: 'Dasar filosofis pemidanaan.' }, { key: 'B', text: 'Studi sistematis hukum sebagai seperangkat norma dan aturan.' }, { key: 'C', text: 'Sejarah peradaban kuno.' }, { key: 'D', text: 'Teori ekonomi perilaku pasar.' }], correct_answer: 'B' },
    ],
    'introduction-to-law': [
      { id: 'itl-q1', module_id: '2', question: 'Apa fungsi utama hukum dalam masyarakat?', options: [{ key: 'A', text: 'Menghasilkan pendapatan pemerintah' }, { key: 'B', text: 'Menjaga ketertiban dan melindungi hak individu' }, { key: 'C', text: 'Mendorong pertumbuhan ekonomi semata' }, { key: 'D', text: 'Mengatur praktik keagamaan' }], correct_answer: 'B' },
      { id: 'itl-q2', module_id: '2', question: 'Sistem common law terutama didasarkan pada:', options: [{ key: 'A', text: 'Kodifikasi dan undang-undang tertulis saja' }, { key: 'B', text: 'Teks keagamaan' }, { key: 'C', text: 'Preseden pengadilan dan yurisprudensi' }, { key: 'D', text: 'Perjanjian internasional semata' }], correct_answer: 'C' },
      { id: 'itl-q3', module_id: '2', question: 'Istilah manakah yang merujuk pada prinsip bahwa tidak ada yang di atas hukum?', options: [{ key: 'A', text: 'Judicial review' }, { key: 'B', text: 'Supremasi hukum (Rule of Law)' }, { key: 'C', text: 'Pemisahan kekuasaan' }, { key: 'D', text: 'Due process' }], correct_answer: 'B' },
      { id: 'itl-q4', module_id: '2', question: 'Apa yang membedakan hukum publik dari hukum privat?', options: [{ key: 'A', text: 'Hukum publik mengatur hubungan antara individu swasta' }, { key: 'B', text: 'Hukum privat lebih penting dari hukum publik' }, { key: 'C', text: 'Hukum publik mengatur hubungan antara individu dengan negara' }, { key: 'D', text: 'Tidak ada perbedaan yang berarti' }], correct_answer: 'C' },
      { id: 'itl-q5', module_id: '2', question: 'Manakah di bawah ini yang merupakan contoh hukum materiil?', options: [{ key: 'A', text: 'Aturan pembuktian' }, { key: 'B', text: 'Prosedur pengadilan' }, { key: 'C', text: 'Unsur-unsur tindak pidana' }, { key: 'D', text: 'Batas waktu pengajuan berkas' }], correct_answer: 'C' },
    ],
    'criminal-law': [
      { id: 'cl-q1', module_id: '3', question: 'Apa dua unsur utama suatu tindak pidana?', options: [{ key: 'A', text: 'Motif dan kesempatan' }, { key: 'B', text: 'Actus reus dan mens rea' }, { key: 'C', text: 'Bukti dan saksi' }, { key: 'D', text: 'Penangkapan dan putusan' }], correct_answer: 'B' },
      { id: 'cl-q2', module_id: '3', question: '"Mens rea" dalam hukum pidana mengacu pada:', options: [{ key: 'A', text: 'Tindakan fisik melakukan kejahatan' }, { key: 'B', text: 'Niat jahat atau kesengajaan melakukan kejahatan' }, { key: 'C', text: 'Kesaksian korban' }, { key: 'D', text: 'Hukuman yang ditetapkan undang-undang' }], correct_answer: 'B' },
      { id: 'cl-q3', module_id: '3', question: 'Standar pembuktian manakah yang berlaku dalam perkara pidana?', options: [{ key: 'A', text: 'Preponderance of evidence (keseimbangan bukti)' }, { key: 'B', text: 'Clear and convincing evidence (bukti yang jelas dan meyakinkan)' }, { key: 'C', text: 'Beyond reasonable doubt (di luar keraguan wajar)' }, { key: 'D', text: 'Probable cause (dugaan yang cukup)' }], correct_answer: 'C' },
      { id: 'cl-q4', module_id: '3', question: 'Manakah di bawah ini yang merupakan alasan pembenar yang valid dalam hukum pidana?', options: [{ key: 'A', text: 'Bela diri (self-defense)' }, { key: 'B', text: 'Kemiskinan' }, { key: 'C', text: 'Tekanan teman sebaya' }, { key: 'D', text: 'Ketidaktahuan akan hukum' }], correct_answer: 'A' },
      { id: 'cl-q5', module_id: '3', question: 'Apa tujuan sanksi pidana?', options: [{ key: 'A', text: 'Hanya untuk merehabilitasi pelaku' }, { key: 'B', text: 'Hanya untuk mengganti kerugian korban' }, { key: 'C', text: 'Untuk menangkal, menghukum, dan merehabilitasi' }, { key: 'D', text: 'Hanya untuk melindungi aparat penegak hukum' }], correct_answer: 'C' },
    ],
    'legal-clinic': [
      { id: 'lc-q1', module_id: '4', question: 'Apa tujuan utama klinik hukum?', options: [{ key: 'A', text: 'Hanya memberikan kuliah teori' }, { key: 'B', text: 'Memberikan mahasiswa pengalaman hukum langsung dengan klien nyata' }, { key: 'C', text: 'Hanya melakukan persidangan semu' }, { key: 'D', text: 'Menilai mahasiswa berdasarkan ujian tertulis saja' }], correct_answer: 'B' },
      { id: 'lc-q2', module_id: '4', question: 'Metode IRAC dalam analisis hukum merupakan singkatan dari:', options: [{ key: 'A', text: 'Isu, Riset, Analisis, Kesimpulan' }, { key: 'B', text: 'Pendahuluan, Aturan, Penerapan, Kutipan' }, { key: 'C', text: 'Isu (Issue), Aturan (Rule), Penerapan (Application), Kesimpulan (Conclusion)' }, { key: 'D', text: 'Pertanyaan, Penalaran, Argumen, Pengadilan' }], correct_answer: 'C' },
      { id: 'lc-q3', module_id: '4', question: 'Konsultasi klien yang efektif memerlukan:', options: [{ key: 'A', text: 'Langsung memberikan pendapat hukum tanpa mendengarkan' }, { key: 'B', text: 'Mendengar secara aktif, empati, dan komunikasi yang jelas' }, { key: 'C', text: 'Hanya membahas biaya jasa' }, { key: 'D', text: 'Menghindari keterlibatan emosional' }], correct_answer: 'B' },
      { id: 'lc-q4', module_id: '4', question: 'Dokumentasi hukum harus mengutamakan:', options: [{ key: 'A', text: 'Panjang dan bertele-tele' }, { key: 'B', text: 'Retorika persuasif semata' }, { key: 'C', text: 'Ketepatan, kejelasan, dan struktur' }, { key: 'D', text: 'Bahasa informal' }], correct_answer: 'C' },
      { id: 'lc-q5', module_id: '4', question: 'Analisis kasus dimulai dengan mengidentifikasi:', options: [{ key: 'A', text: 'Pendapat pribadi hakim' }, { key: 'B', text: 'Kondisi emosional klien' }, { key: 'C', text: 'Fakta-fakta kunci dan isu-isu hukum' }, { key: 'D', text: 'Biaya perkara' }], correct_answer: 'C' },
    ],
    'legal-reasoning': [
      { id: 'lr-q1', module_id: '5', question: 'Penalaran hukum deduktif bergerak dari:', options: [{ key: 'A', text: 'Kasus spesifik ke prinsip umum' }, { key: 'B', text: 'Aturan umum ke kesimpulan spesifik' }, { key: 'C', text: 'Pendapat ke fakta' }, { key: 'D', text: 'Bukti ke kesaksian' }], correct_answer: 'B' },
      { id: 'lr-q2', module_id: '5', question: 'Penalaran analogis dalam hukum digunakan ketika:', options: [{ key: 'A', text: 'Sebuah undang-undang tertulis langsung berlaku' }, { key: 'B', text: 'Tidak ada preseden langsung dan kasus serupa menjadi panduan' }, { key: 'C', text: 'Hakim mengabaikan semua kasus sebelumnya' }, { key: 'D', text: 'Hukum internasional mengesampingkan hukum domestik' }], correct_answer: 'B' },
      { id: 'lr-q3', module_id: '5', question: 'Penalaran induktif dalam hukum membangun:', options: [{ key: 'A', text: 'Hasil kasus spesifik dari undang-undang' }, { key: 'B', text: 'Prinsip hukum umum dari pola kasus spesifik' }, { key: 'C', text: 'Amandemen konstitusional' }, { key: 'D', text: 'Dakwaan pidana' }], correct_answer: 'B' },
      { id: 'lr-q4', module_id: '5', question: 'Sumber primer untuk penelitian hukum adalah:', options: [{ key: 'A', text: 'Ringkasan buku teks hukum' }, { key: 'B', text: 'Artikel jurnal hukum' }, { key: 'C', text: 'Putusan pengadilan atau undang-undang' }, { key: 'D', text: 'Kamus hukum' }], correct_answer: 'C' },
      { id: 'lr-q5', module_id: '5', question: 'Pendekatan silogistik dalam analisis hukum melibatkan:', options: [{ key: 'A', text: 'Meminta panduan dari juri' }, { key: 'B', text: 'Menyatakan aturan, menerapkannya pada fakta, kemudian menyimpulkan' }, { key: 'C', text: 'Mengabaikan yurisprudensi yang ada' }, { key: 'D', text: 'Mengacu pada opini publik' }], correct_answer: 'B' },
    ],
    'career-preparation': [
      { id: 'cp-q1', module_id: '6', question: 'Manakah di bawah ini yang BUKAN jalur karier umum di bidang hukum?', options: [{ key: 'A', text: 'Rekanan firma hukum swasta' }, { key: 'B', text: 'Jaksa pemerintah' }, { key: 'C', text: 'Insinyur perangkat lunak' }, { key: 'D', text: 'Penasihat hukum perusahaan' }], correct_answer: 'C' },
      { id: 'cp-q2', module_id: '6', question: 'Etika profesi dalam hukum mengharuskan:', options: [{ key: 'A', text: 'Membagikan rahasia klien bila diperlukan' }, { key: 'B', text: 'Kerahasiaan, kompetensi, dan kejujuran' }, { key: 'C', text: 'Mengutamakan biaya jasa di atas kepentingan klien' }, { key: 'D', text: 'Menghindari semua sidang pengadilan' }], correct_answer: 'B' },
      { id: 'cp-q3', module_id: '6', question: 'Membangun jaringan dalam profesi hukum penting karena:', options: [{ key: 'A', text: 'Itu satu-satunya cara untuk lulus ujian advokat' }, { key: 'B', text: 'Koneksi membuka peluang dan mentorship' }, { key: 'C', text: 'Menggantikan kebutuhan akan keahlian hukum' }, { key: 'D', text: 'Menjamin gaji yang tinggi' }], correct_answer: 'B' },
      { id: 'cp-q4', module_id: '6', question: 'Sektor mana yang mempekerjakan pengacara untuk mewakili kepentingan pemerintah?', options: [{ key: 'A', text: 'Praktik swasta' }, { key: 'B', text: 'Departemen hukum perusahaan' }, { key: 'C', text: 'Pemerintah/sektor publik' }, { key: 'D', text: 'LSM saja' }], correct_answer: 'C' },
      { id: 'cp-q5', module_id: '6', question: 'Pendidikan hukum berkelanjutan (CLE) diperlukan untuk:', options: [{ key: 'A', text: 'Mengulang ujian masuk fakultas hukum' }, { key: 'B', text: 'Mempertahankan kompetensi profesional dan izin praktik' }, { key: 'C', text: 'Berganti bidang praktik tanpa belajar' }, { key: 'D', text: 'Menghindari pembayaran pajak' }], correct_answer: 'B' },
    ],
  },
};

// ─── Video Pembelajaran (Learning Videos) ───────────────────────────────────

export const expertContent: Record<Lang, Array<{
  id: string; title: string; category: string; author: string;
  published_date: string; content_body: string; read_time: string; image: string; video_url: string; tags: string[];
}>> = {
  en: [
    {
      id: '1',
      title: 'Video Lesson: Foundational Legal Reasoning & Juridical Thinking',
      category: 'Legal Theory',
      author: 'Prof. Dr. Sari Winata, S.H., M.H.',
      published_date: '2025-04-12',
      read_time: '18 min video',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/KmW9nhgzEoA',
      tags: ['Video', 'Legal Reasoning', 'Jurisprudence'],
      content_body: `In this comprehensive video lecture, Prof. Dr. Sari Winata breaks down the mechanics of legal reasoning and how judges and legal counsel construct airtight arguments.\n\n### Video Outline & Timestamps\n- **00:00 - 03:15**: Introduction to Juridical Thinking & The Syllogism\n- **03:16 - 08:45**: Deductive vs. Inductive Arguments in Case Law\n- **08:46 - 13:20**: Analogical Reasoning and Distinguishing Precedents\n- **13:21 - 18:00**: Real-world Courtroom Application & Summary\n\n### Key Takeaways\n1. Legal reasoning provides objectivity and protects judicial integrity.\n2. Deductive logic moves from statutory premises to factual conclusions.\n3. Mastery of legal interpretation is paramount for legal drafting and advocacy.`,
    },
    {
      id: '2',
      title: 'Video Lesson: Criminal Liability, Actus Reus & Mens Rea',
      category: 'Criminal Law',
      author: 'Dr. Andi Setiawan, S.H., LL.M.',
      published_date: '2025-04-08',
      read_time: '15 min video',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/Utxw1GArcKo',
      tags: ['Video', 'Criminal Law', 'Penal Code'],
      content_body: `A deep-dive video walkthrough into the core elements required to establish criminal liability under modern penal codes.\n\n### Video Outline & Timestamps\n- **00:00 - 02:30**: Core Principles of Criminal Responsibility\n- **02:31 - 07:15**: Deconstructing Actus Reus (The Prohibited Conduct)\n- **07:16 - 11:40**: Establishing Mens Rea (Intent, Negligence, Malice)\n- **11:41 - 15:00**: Defenses, Justifications & Excuses\n\n### Key Takeaways\n1. Both actus reus and mens rea must concur in criminal offenses.\n2. Strict liability exceptions are narrowly construed.\n3. Mitigating circumstances alter penal outcomes.`,
    },
    {
      id: '3',
      title: 'Video Masterclass: Corporate Practice & Commercial Transactions',
      category: 'Corporate Practice',
      author: 'Rizky Pratama, S.H.',
      published_date: '2025-04-03',
      read_time: '20 min video',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/ocRQfr2Yuhs',
      tags: ['Video', 'Corporate Law', 'Contracts'],
      content_body: `An engaging video session exploring the real-life workflows of corporate lawyers handling commercial agreements and regulatory compliance.\n\n### Video Outline & Timestamps\n- **00:00 - 04:00**: Structure of Top Commercial Agreements\n- **04:01 - 10:30**: Due Diligence Best Practices & Risk Audits\n- **10:31 - 16:15**: Negotiating Reps & Warranties, Indemnities\n- **16:16 - 20:00**: Closing Protocols & Practical Career Advice\n\n### Key Takeaways\n1. Commercial awareness is as vital as black-letter law.\n2. Thorough due diligence mitigates post-transaction liability.\n3. Contract drafting demands absolute linguistic precision.`,
    },
    {
      id: '4',
      title: 'Video Lecture: Constitutional Law & Judicial Review in Indonesia',
      category: 'Constitutional Law',
      author: 'Dr. Maya Lestari, S.H., M.H.',
      published_date: '2025-03-28',
      read_time: '16 min video',
      image: 'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/xaJuFbtuK7E',
      tags: ['Video', 'Constitutional Law', 'Human Rights'],
      content_body: `This video explores how constitutional review safeguards fundamental human rights and democratic checks and balances.\n\n### Video Outline & Timestamps\n- **00:00 - 03:20**: The Supremacy of UUD 1945\n- **03:21 - 08:10**: Jurisdiction of the Constitutional Court (Mahkamah Konstitusi)\n- **08:11 - 12:45**: Landmark Rulings on Fundamental Freedoms\n- **12:46 - 16:00**: Preparing a Constitutional Petition\n\n### Key Takeaways\n1. The constitution is the supreme law of the land.\n2. Judicial review checks statutory overreach against human rights guarantees.\n3. Standing requires demonstrable constitutional impairment.`,
    },
    {
      id: '5',
      title: 'Video Simulation: Civil Litigation & Courtroom Proceedings',
      category: 'Civil Procedure',
      author: 'Prof. Dr. Budi Santoso, S.H., M.S.',
      published_date: '2025-03-22',
      read_time: '22 min video',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/5NPTAI3LX8k',
      tags: ['Video', 'Litigation', 'Courtroom'],
      content_body: `Step inside the courtroom with this step-by-step video simulation of civil dispute proceedings from filing a lawsuit to final execution.\n\n### Video Outline & Timestamps\n- **00:00 - 04:30**: Pre-trial Mediation & Settlement Attempts\n- **04:31 - 10:00**: Drafting Pleadings, Answers, and Counterclaims\n- **10:01 - 16:45**: Evidentiary Stage (Documentary, Witness, Expert)\n- **16:46 - 22:00**: Verdict Delivery & Execution Protocols\n\n### Key Takeaways\n1. Court-mandated mediation must precede trial.\n2. The burden of proof rests on the asserting party.\n3. Judgment execution requires formal writ (*fiat eksekusi*).`,
    },
    {
      id: '6',
      title: 'Video Guide: Legal Tech & Future Career Navigation',
      category: 'Legal Careers',
      author: 'Dimas Aditya, S.H.',
      published_date: '2025-03-15',
      read_time: '14 min video',
      image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/FE-ydsVlRa8',
      tags: ['Video', 'Career', 'Legal Tech'],
      content_body: `Discover how legal technology and artificial intelligence are revolutionizing modern law practice and how students can position themselves for success.\n\n### Video Outline & Timestamps\n- **00:00 - 03:00**: The Changing Landscape of Legal Services\n- **03:01 - 07:30**: AI in Document Review and Legal Research\n- **07:31 - 11:00**: Emerging Practice Areas: Fintech, Privacy, Cyber\n- **11:01 - 14:00**: Actionable Steps to Build Your Legal Brand\n\n### Key Takeaways\n1. Tech literacy is now a baseline requirement for new attorneys.\n2. Specialized knowledge in digital regulation commands premium value.\n3. Early career networking compounds long-term professional growth.`,
    },
  ],
  id: [
    {
      id: '1',
      title: 'Video Pembelajaran: Fondasi Penalaran Hukum & Cara Berpikir Yuridis',
      category: 'Teori Hukum',
      author: 'Prof. Dr. Sari Winata, S.H., M.H.',
      published_date: '12 Apr 2025',
      read_time: '18 menit video',
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/KmW9nhgzEoA',
      tags: ['Video', 'Penalaran Hukum', 'Filsafat Hukum'],
      content_body: `Dalam video pembelajaran mendalam ini, Prof. Dr. Sari Winata membedah teknik penalaran hukum, logika silogisme hukum, dan cara menyusun argumen yuridis yang solid.\n\n### Garis Besar Video & Capaian Belajar\n- **00:00 - 03:15**: Pengantar Cara Berpikir Yuridis & Silogisme\n- **03:16 - 08:45**: Perbedaan Argumen Deduktif dan Induktif dalam Kasus Konkret\n- **08:46 - 13:20**: Penalaran Analogis dan Konstruksi Hukum\n- **13:21 - 18:00**: Penerapan Praktis di Pengadilan & Ringkasan Materi\n\n### Poin Kunci Pembelajaran\n1. Penalaran hukum menjamin keadilan objektif dan bebas dari bias emosional.\n2. Logika silogistik menghubungkan aturan umum perundang-undangan dengan fakta kasus.\n3. Penguasaan interpretasi hukum adalah kunci utama dalam pembuatan legal opinion dan advokasi.`,
    },
    {
      id: '2',
      title: 'Video Pembelajaran: Pertanggungjawaban Pidana, Actus Reus & Mens Rea',
      category: 'Hukum Pidana',
      author: 'Dr. Andi Setiawan, S.H., LL.M.',
      published_date: '8 Apr 2025',
      read_time: '15 menit video',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/Utxw1GArcKo',
      tags: ['Video', 'Hukum Pidana', 'KUHP'],
      content_body: `Video tutorial komprehensif yang menguraikan unsur-unsur penting untuk menentukan pertanggungjawaban pidana berdasarkan KUHP baru dan doktrin hukum pidana modern.\n\n### Garis Besar Video & Capaian Belajar\n- **00:00 - 02:30**: Prinsip Dasar Asas Legalitas dan Kesalahan\n- **02:31 - 07:15**: Membedah Unsur Actus Reus (Perbuatan Lahiriah yang Dilarang)\n- **07:16 - 11:40**: Membuktikan Mens Rea (Kesengajaan, Kealpaan/Kelalaian)\n- **11:41 - 15:00**: Alasan Penghapus Pidana (Pembenar dan Pemaaf)\n\n### Poin Kunci Pembelajaran\n1. Tiada pidana tanpa kesalahan (geen straf tanpa schuld).\n2. Unsur objektif dan subjektif wajib terpenuhi secara kumulatif.\n3. Pemahaman alasan pembenar dan pemaaf sangat krusial dalam pembelaan advokat.`,
    },
    {
      id: '3',
      title: 'Video Masterclass: Praktik Corporate Lawyer & Negosiasi Kontrak Bisnis',
      category: 'Hukum Korporasi',
      author: 'Rizky Pratama, S.H.',
      published_date: '3 Apr 2025',
      read_time: '20 menit video',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/ocRQfr2Yuhs',
      tags: ['Video', 'Hukum Bisnis', 'Kontrak'],
      content_body: `Sesi video pembelajaran praktis mengenai rutinitas harian seorang konsultan hukum perusahaan (corporate lawyer), teknik due diligence, dan perancangan kontrak komersial.\n\n### Garis Besar Video & Capaian Belajar\n- **00:00 - 04:00**: Struktur Pokok Perjanjian Komersial Berstandar Internasional\n- **04:01 - 10:30**: Praktik Uji Tuntas Hukum (Legal Due Diligence)\n- **10:31 - 16:15**: Negosiasi Klausul Representasi, Jaminan, dan Ganti Rugi\n- **16:16 - 20:00**: Proses Closing Transaksi & Tips Menembus Firma Hukum Papan Atas\n\n### Poin Kunci Pembelajaran\n1. Pemahaman bisnis klien sama pentingnya dengan penguasaan pasal hukum.\n2. Ketelitian dalam klausul pembatasan tanggung jawab melindungi aset korporasi.\n3. Bahasa hukum kontrak harus lugas, tegas, dan tidak bermakna ganda.`,
    },
    {
      id: '4',
      title: 'Video Pembelajaran: Hukum Tata Negara & Pengujian Undang-Undang di MK',
      category: 'Hukum Tata Negara',
      author: 'Dr. Maya Lestari, S.H., M.H.',
      published_date: '28 Mar 2025',
      read_time: '16 menit video',
      image: 'https://images.unsplash.com/photo-1555661530-68c8e98db4e6?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/xaJuFbtuK7E',
      tags: ['Video', 'Hukum Tata Negara', 'Mahkamah Konstitusi'],
      content_body: `Video pembelajaran yang membahas supremasi konstitusi UUD 1945, perlindungan hak konstitusional warga negara, dan mekanisme pengujian undang-undang (judicial review).\n\n### Garis Besar Video & Capaian Belajar\n- **00:00 - 03:20**: Konsep Negara Hukum (Rechtsstaat) & Supremasi Konstitusi\n- **03:21 - 08:10**: Kewenangan Mahkamah Konstitusi dalam UUD 1945\n- **08:11 - 12:45**: Bedah Putusan Penting Terkait Hak Asasi Manusia\n- **12:46 - 16:00**: Cara Menyusun Permohonan Uji Materiil yang Kuat\n\n### Poin Kunci Pembelajaran\n1. Konstitusi adalah hukum tertinggi yang membatasi kesewenang-wenangan penguasa.\n2. Legal standing pemohon wajib membuktikan adanya kerugian konstitusional nyata.\n3. Putusan MK bersifat final and binding serta mengikat umum (erga omnes).`,
    },
    {
      id: '5',
      title: 'Video Simulasi: Praktik Peradilan Perdata dari Gugatan hingga Eksekusi',
      category: 'Hukum Acara Perdata',
      author: 'Prof. Dr. Budi Santoso, S.H., M.S.',
      published_date: '22 Mar 2025',
      read_time: '22 menit video',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/5NPTAI3LX8k',
      tags: ['Video', 'Peradilan', 'Litigasi'],
      content_body: `Saksikan simulasi langkah demi langkah proses persidangan perdata di pengadilan negeri, mulai dari mediasi wajib, pembuktian surat dan saksi, hingga pelaksanaan putusan.\n\n### Garis Besar Video & Capaian Belajar\n- **00:00 - 04:30**: Tahapan Mediasi Wajib Berdasarkan Perma No. 1/2016\n- **04:31 - 10:00**: Penyusunan Gugatan, Jawaban, Eksepsi, dan Rekonvensi\n- **10:01 - 16:45**: Tahap Pembuktian (Surat, Saksi, Ahli, dan Sumpah)\n- **16:46 - 22:00**: Pembacaan Putusan & Prosedur Eksekusi Riil\n\n### Poin Kunci Pembelajaran\n1. Tahap mediasi wajib ditempuh untuk mencari perdamaian para pihak.\n2. Barang siapa mendalilkan sesuatu hak, wajib membuktikannya (Pasal 1865 KUHPerdata).\n3. Eksekusi putusan hanya dapat dilaksanakan melalui penetapan ketua pengadilan.`,
    },
    {
      id: '6',
      title: 'Video Panduan: Legal Tech & Peluang Karier Sarjana Hukum Masa Depan',
      category: 'Karier & Profesi',
      author: 'Dimas Aditya, S.H.',
      published_date: '15 Mar 2025',
      read_time: '14 menit video',
      image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80',
      video_url: 'https://www.youtube.com/embed/FE-ydsVlRa8',
      tags: ['Video', 'Legal Tech', 'Karier Hukum'],
      content_body: `Video inspiratif mengenai bagaimana kecerdasan buatan (AI) dan digitalisasi mengubah industri hukum, serta keahlian baru yang dibutuhkan sarjana hukum masa depan.\n\n### Garis Besar Video & Capaian Belajar\n- **00:00 - 03:00**: Disrupsi Teknologi dalam Layanan Jasa Hukum\n- **03:01 - 07:30**: Pemanfaatan AI untuk Riset Hukum dan Analisis Berkas\n- **07:31 - 11:00**: Peluang Karier Baru: Legal Tech Engineer, Data Privacy Officer\n- **11:01 - 14:00**: Langkah Konkret Membangun Portofolio & Personal Branding Yuridis\n\n### Poin Kunci Pembelajaran\n1. Sarjana hukum yang melek teknologi memiliki keunggulan kompetitif tinggi.\n2. Etika profesi dan empati manusia tidak dapat digantikan oleh kecerdasan buatan.\n3. Bangun reputasi profesional dan jaringan sedini mungkin di bangku kuliah.`,
    },
  ],
};

// ─── Progress Data ────────────────────────────────────────────────────────────

export const progressContent: Record<Lang, typeof import('./mock-data').mockProgress> = {
  en: {
    overall_percentage: 62,
    completed_chapters: 5,
    total_chapters: 8,
    total_hours: '4h 32m',
    quizzes_taken: 4,
    average_score: 80,
    streak_days: 5,
    points: 1250,
    modules: [
      { slug: 'legal-science', name: 'Introduction to Legal Science (PIH)', completed: 3, total: 7, status: 'In Progress', last_accessed: '12 Apr 2025' },
      { slug: 'introduction-to-law', name: 'Introduction to Law', completed: 2, total: 4, status: 'In Progress', last_accessed: '10 Apr 2025' },
      { slug: 'criminal-law', name: 'Criminal Law', completed: 1, total: 4, status: 'In Progress', last_accessed: '8 Apr 2025' },
      { slug: 'legal-clinic', name: 'Legal Clinic', completed: 0, total: 4, status: 'Not Started', last_accessed: '-' },
      { slug: 'legal-reasoning', name: 'Legal Reasoning & Research Methodology', completed: 0, total: 4, status: 'Not Started', last_accessed: '-' },
      { slug: 'career-preparation', name: 'Legal Industry & Career Preparation', completed: 0, total: 4, status: 'Not Started', last_accessed: '-' },
    ],
    recent_quizzes: [
      { chapter: 'Chapter 1 – Meaning & Scope of Legal Science', module: 'Introduction to Legal Science (PIH)', date: '10 Apr 2025', score: 80 },
      { chapter: 'Chapter 2 – Legal Concepts', module: 'Introduction to Law', date: '10 Apr 2025', score: 60 },
      { chapter: 'Chapter 5 – Sources of Law', module: 'Introduction to Legal Science (PIH)', date: '8 Apr 2025', score: 100 },
      { chapter: 'Chapter 3 – Elements of Crime', module: 'Criminal Law', date: '3 Apr 2025', score: 70 },
      { chapter: 'Chapter 1 – Legal Clinic', module: 'Legal Clinic', date: '-', score: -1 },
    ],
  },
  id: {
    overall_percentage: 62,
    completed_chapters: 5,
    total_chapters: 7,
    total_hours: '4j 32m',
    quizzes_taken: 4,
    average_score: 80,
    streak_days: 5,
    points: 1250,
    modules: [
      { slug: 'legal-science', name: 'Pengantar Ilmu Hukum (PIH)', completed: 3, total: 7, status: 'Sedang Berjalan', last_accessed: '12 Apr 2025' },
      { slug: 'introduction-to-law', name: 'Pengantar Hukum', completed: 2, total: 4, status: 'Sedang Berjalan', last_accessed: '10 Apr 2025' },
      { slug: 'criminal-law', name: 'Hukum Pidana', completed: 1, total: 4, status: 'Sedang Berjalan', last_accessed: '8 Apr 2025' },
      { slug: 'legal-clinic', name: 'Klinik Hukum', completed: 0, total: 4, status: 'Belum Dimulai', last_accessed: '-' },
      { slug: 'legal-reasoning', name: 'Penalaran Hukum & Metodologi Penelitian', completed: 0, total: 4, status: 'Belum Dimulai', last_accessed: '-' },
      { slug: 'career-preparation', name: 'Industri Hukum & Persiapan Karier', completed: 0, total: 4, status: 'Belum Dimulai', last_accessed: '-' },
    ],
    recent_quizzes: [
      { chapter: 'Bab 1 – Pengantar & Ruang Lingkup', module: 'Pengantar Ilmu Hukum (PIH)', date: '10 Apr 2025', score: 80 },
      { chapter: 'Bab 2 – Konsep Hukum', module: 'Pengantar Hukum', date: '10 Apr 2025', score: 60 },
      { chapter: 'Bab 5 – Sumber-Sumber Hukum', module: 'Pengantar Ilmu Hukum (PIH)', date: '8 Apr 2025', score: 100 },
      { chapter: 'Bab 3 – Unsur Tindak Pidana', module: 'Hukum Pidana', date: '3 Apr 2025', score: 70 },
      { chapter: 'Bab 1 – Klinik Hukum', module: 'Klinik Hukum', date: '-', score: -1 },
    ],
  },
};

// ─── Achievements ─────────────────────────────────────────────────────────────

export const achievementsContent: Record<Lang, typeof import('./mock-data').mockAchievements> = {
  en: [
    { id: '1', name: 'First Chapter Completed', description: 'Completed Chapter 1 (Introduction to Legal Science)', date: '8 Apr 2025', icon: '📖', color: 'amber' },
    { id: '2', name: 'Quiz Champion', description: 'Scored 80% on your last quiz.', date: '8 Apr 2025', icon: '⭐', color: 'yellow' },
    { id: '3', name: 'Learning Streak', description: '3 days in a row', date: '8 Apr 2025', icon: '🔥', color: 'red' },
    { id: '4', name: 'Knowledge Seeker', description: 'Completed 5 chapters', date: '7 Apr 2025', icon: '📚', color: 'maroon' },
  ],
  id: [
    { id: '1', name: 'Bab Pertama Selesai', description: 'Menyelesaikan Bab 1 (Pengantar Ilmu Hukum)', date: '8 Apr 2025', icon: '📖', color: 'amber' },
    { id: '2', name: 'Juara Kuis', description: 'Meraih nilai 80% pada kuis terakhir.', date: '8 Apr 2025', icon: '⭐', color: 'yellow' },
    { id: '3', name: 'Beruntun Belajar', description: '3 hari berturut-turut', date: '8 Apr 2025', icon: '🔥', color: 'red' },
    { id: '4', name: 'Pencari Ilmu', description: 'Menyelesaikan 5 bab', date: '7 Apr 2025', icon: '📚', color: 'maroon' },
  ],
};
