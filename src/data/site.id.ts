// Bahasa Indonesia content, mirroring src/data/site.ts. Figures are the same as the English page;
// only number formatting follows Indonesian style (86.370 for 86,370). Product names stay in English.
import type { CaseStudy, Engagement, FeaturedEngagement, Faq, Metric, Offer, PlatformChoice, ProcessStep } from "./site";

export const METRICS: Metric[] = [
	{ value: "27", label: "proyek selesai" },
	{ value: "$300K+", label: "penghematan biaya" },
	{ value: "16K+", label: "jam kerja dihemat" },
];

export const INDUSTRIES = ["Minyak & gas", "Manufaktur", "Logistik", "Keuangan & perpajakan", "Fasilitas"];

export const CASE_STUDIES: CaseStudy[] = [
	{
		slug: "invoice-coretax",
		title: "Pemrosesan faktur & CoreTax",
		summary: "Faktur diunggah, dibaca, dan disiapkan untuk CoreTax tanpa perlu diketik ulang.",
		duration: "1 bulan",
		result: "Waktu unggah dari hitungan jam menjadi hitungan detik",
		tools: ["Power Apps", "Dataverse", "Power Automate", "AI Builder"],
		track: "power-platform",
	},
	{
		slug: "inventory-management",
		title: "Manajemen inventaris",
		summary: "Persetujuan berjenjang dan nilai stok yang lebih rendah di seluruh lokasi.",
		duration: "4 bulan",
		result: "Penghematan US$86.370 dan 5.035 jam waktu nonproduktif kembali produktif",
		tools: ["Power Apps", "Dataverse", "Power Automate", "Power BI"],
		track: "power-platform",
	},
	{
		slug: "rpa-invoice-validation",
		title: "RPA untuk validasi faktur",
		summary: "Validasi otomatis yang langsung mengalir ke pelaporan.",
		duration: "3 bulan",
		result: "Produktivitas naik 96%",
		tools: ["Power Apps", "Power Automate Desktop", "Dataverse", "AI Builder"],
		track: "power-platform",
	},
	{
		slug: "equipment-checklist",
		title: "Aplikasi checklist peralatan",
		summary: "Checklist kesiapan berbasis kertas diganti aplikasi dengan ekspor PDF.",
		duration: "1 bulan",
		result: "Produktivitas naik 76%",
		tools: ["Power Apps", "Dataverse", "Power Automate"],
		track: "power-platform",
	},
	{
		slug: "employee-timesheet",
		title: "Aplikasi timesheet karyawan",
		summary: "Timesheet operator dengan pengingat dan data yang siap untuk penggajian.",
		duration: "5 bulan",
		result: "Dashboard pemantauan operator secara real-time",
		tools: ["Power Apps", "Dataverse", "Power Automate", "Power BI"],
		track: "power-platform",
	},
	{
		slug: "document-license-tracker",
		title: "Pelacak dokumen & lisensi",
		summary: "Satu library SharePoint untuk lisensi dan dokumen, dengan pengingat masa berlaku.",
		duration: "2 bulan",
		result: "150 peringatan masa berlaku berjalan otomatis",
		tools: ["Power Apps", "SharePoint", "Power Automate", "Power BI"],
		track: "power-platform",
	},
	{
		slug: "material-catalog",
		title: "Katalog material & brosur",
		summary: "Katalog bersama dengan pembuatan brosur sekali klik.",
		duration: "1 bulan",
		result: "Hemat 5 sampai 10 jam per pengguna setiap minggu",
		tools: ["Power Apps", "SharePoint", "Power Automate"],
		track: "power-platform",
	},
	{
		slug: "visitor-management",
		title: "Manajemen tamu",
		summary: "Pendaftaran tamu dengan pemantauan langsung untuk tim fasilitas.",
		duration: "1 minggu",
		result: "Validasi lebih cepat saat keadaan darurat",
		tools: ["Power Apps", "Microsoft Forms", "Power Automate Desktop", "SharePoint"],
		track: "power-platform",
	},
];

export const POWER_PLATFORM_OFFERS: Offer[] = [
	{
		title: "Aplikasi bisnis",
		outcome: "Ganti formulir kertas dan spreadsheet dengan aplikasi yang benar-benar dipakai tim Anda.",
		points: ["Power Apps canvas dan model-driven", "Checklist, inspeksi, dan persetujuan", "Bisa dipakai di ponsel, tablet, dan desktop"],
	},
	{
		title: "Otomasi proses",
		outcome: "Hilangkan rantai persetujuan manual dan pekerjaan salin-tempel dari keseharian tim.",
		points: ["Power Automate cloud flow", "Power Automate Desktop (RPA) untuk sistem lama", "Pengingat, eskalasi, dan jejak audit"],
	},
	{
		title: "Pelaporan",
		outcome: "Dashboard yang disusun berdasarkan keputusan yang perlu diambil para manajer.",
		points: ["Laporan dan model data Power BI", "Data langsung dari Dataverse, SharePoint, dan ekspor ERP", "Row-level security"],
	},
	{
		title: "Document AI",
		outcome: "Baca faktur, formulir, dan kartu identitas secara otomatis tanpa mengetik ulang.",
		points: ["Pemrosesan dokumen dengan AI Builder", "Aturan validasi sebelum data masuk", "Peninjauan manual hanya untuk pengecualian"],
	},
	{
		title: "Platform data",
		outcome: "Satu tempat terstruktur untuk data Anda, bukan file yang tersebar di mana-mana.",
		points: ["Desain Dataverse dan SharePoint", "Security role dan environment", "Solution dan ALM untuk rilis yang aman"],
	},
	{
		title: "Konsultasi & serah terima",
		outcome: "Sistem yang bisa dijalankan dan dikembangkan sendiri oleh tim Anda setelah proyek selesai.",
		points: ["Tinjauan arsitektur dan lisensi", "Dokumentasi dan pelatihan admin", "Masa pemeliharaan setelah go-live"],
	},
];

export const FULL_STACK_OFFERS: Offer[] = [
	{
		title: "Aplikasi web & portal kustom",
		outcome: "Portal pelanggan, vendor, dan mitra untuk pengguna di luar tenant Microsoft 365 Anda.",
		points: ["Front end dan API berbasis TypeScript", "Akses berbasis peran dan log audit", "Terintegrasi dengan Dataverse, SharePoint, dan ERP Anda"],
	},
	{
		title: "Platform SaaS & MVP",
		outcome: "Ubah tool internal atau ide menjadi produk yang bisa dijual.",
		points: ["Model data multi-tenant", "Pendaftaran, integrasi penagihan, dan konsol admin", "Siap tumbuh tanpa harus dibangun ulang"],
	},
	{
		title: "Pipeline OCR & otomasi",
		outcome: "Pemrosesan dokumen bervolume tinggi tanpa lisensi per pengguna.",
		points: ["Unggah, ekstrak, validasi, ekspor", "Pemrosesan dengan Azure AI atau di edge", "Antrean dan retry agar tetap andal"],
	},
	{
		title: "Sistem berbasis edge",
		outcome: "Situs dan API yang cepat dan hemat biaya, dilayani dekat dengan pengguna Anda.",
		points: ["Cloudflare Workers, D1, R2, dan KV", "Biaya operasional sesuai pemakaian", "Jangkauan global sejak awal"],
	},
];

export const PLATFORM_GUIDE: PlatformChoice[] = [
	{
		name: "Microsoft Power Platform",
		bestFor: "Proses internal untuk tim yang sudah memakai Microsoft 365.",
		signals: [
			"Pengguna sudah memiliki lisensi Microsoft 365",
			"Persetujuan, formulir, checklist, pelaporan",
			"Anda ingin sistem berjalan dalam hitungan minggu, bukan bulan",
		],
		tradeOff: "Lisensi per pengguna menjadi mahal untuk jumlah pengguna yang besar atau pengguna eksternal.",
	},
	{
		name: "Azure",
		bestFor: "Sistem enterprise dengan integrasi kompleks dan kebutuhan keamanan yang ketat.",
		signals: [
			"Single sign-on dengan Microsoft Entra ID",
			"Integrasi dengan SAP, ERP, atau database lama",
			"Proses latar belakang dan pemrosesan volume tinggi",
		],
		tradeOff: "Butuh lebih banyak engineering dan operasional cloud dibanding solusi low-code.",
	},
	{
		name: "Cloudflare",
		bestFor: "Aplikasi publik, portal, dan API yang harus cepat dan murah dijalankan.",
		signals: ["Pengguna eksternal atau pelanggan", "Trafik yang melonjak atau tumbuh cepat", "Anggaran biaya operasional yang ketat"],
		tradeOff: "Kurang cocok untuk akses mendalam ke data Microsoft 365 tanpa lapisan integrasi.",
	},
];

export const PROCESS_STEPS: ProcessStep[] = [
	{
		title: "Petakan proses",
		text: "Kami duduk bersama orang yang menjalankan pekerjaannya dan memetakan proses saat ini, agar solusinya menjawab hambatan yang sebenarnya.",
	},
	{
		title: "Pilih platform yang tepat",
		text: "Power Platform, Azure, atau Cloudflare, dipilih berdasarkan lisensi, pengguna, keamanan, dan biaya operasional, bukan kebiasaan.",
	},
	{
		title: "Bangun dengan data nyata",
		text: "Software yang sudah berjalan dengan data Anda yang sebenarnya, dengan checkpoint mingguan agar Anda melihat progres dan bisa mengarahkan sejak awal.",
	},
	{
		title: "Serah terima dengan benar",
		text: "Dokumentasi, pelatihan admin, dan masa pemeliharaan setelah go-live, agar tim Anda benar-benar menguasai sistem yang kami bangun.",
	},
];

export const PRICE_FALLBACK = "Harga sesuai scope";

export const ENGAGEMENTS: Engagement[] = [
	{
		name: "Discovery sprint",
		forWho: "Anda tahu ada yang tidak berjalan baik, tetapi belum tahu apa yang perlu dibangun.",
		includes: [
			"Pemetaan proses as-is bersama tim Anda",
			"Rekomendasi platform beserta gambaran lisensi dan biaya operasional",
			"Desain to-be dan prototipe yang bisa diklik",
			"Penawaran harga tetap untuk tahap pembangunan",
		],
		price: null,
	},
	{
		name: "Pembangunan dengan scope tetap",
		forWho: "Anda sudah punya proses atau produk yang jelas untuk dibangun dan diluncurkan.",
		includes: [
			"Scope, timeline, dan kriteria penerimaan yang disepakati",
			"Demo mingguan dengan data nyata",
			"Deployment ke tenant atau akun cloud Anda",
			"Dokumentasi, pelatihan admin, dan masa pemeliharaan",
		],
		price: null,
		featured: true,
	},
	{
		name: "Dukungan terkelola",
		forWho: "Aplikasi Anda sudah berjalan dan Anda butuh pihak yang terus menyempurnakannya.",
		includes: [
			"Monitoring, perbaikan, dan penyempurnaan kecil",
			"Pembaruan lisensi dan platform kami tangani",
			"Evaluasi bulanan tentang apa yang perlu ditingkatkan",
			"Prioritas untuk permintaan baru",
		],
		price: null,
	},
];

export const FAQS: Faq[] = [
	{
		q: "Sebaiknya pakai Power Platform atau dibangun kustom?",
		a: "Tergantung siapa penggunanya, berapa jumlahnya, dan lisensi apa yang sudah dimiliki. Tim internal yang sudah memakai Microsoft 365 biasanya paling cepat mendapat hasil dengan Power Platform. Pengguna eksternal, jumlah pengguna yang besar, atau ide produk biasanya lebih cocok dibangun kustom di Azure atau Cloudflare. Kami memberi rekomendasi di tahap discovery beserta perbandingan biaya masing-masing.",
	},
	{
		q: "Apakah bisa bekerja dengan tenant dan data Microsoft 365 kami yang sudah ada?",
		a: "Bisa. Solusi Power Platform dibangun di dalam tenant Anda, dan sistem kustom dapat membaca serta menulis data Dataverse, SharePoint, dan data Microsoft lainnya melalui integrasi yang aman.",
	},
	{
		q: "Apa yang terjadi setelah go-live?",
		a: "Setiap proyek ditutup dengan dokumentasi, pelatihan admin, dan masa pemeliharaan setelah go-live. Jika Anda ingin penyempurnaan berkelanjutan setelahnya, layanan dukungan terkelola mencakup hal itu.",
	},
	{
		q: "Industri apa saja yang Anda tangani?",
		a: "Sebagian besar tim operasional, logistik, minyak dan gas, manufaktur, fasilitas, dan keuangan. Kesamaannya: ada proses yang masih berjalan dengan kertas, spreadsheet, atau email.",
	},
];

/** Anonymous on purpose, like the English version: no client name, logo, people, prices or quote numbers. */
export const FEATURED_ENGAGEMENT: FeaturedEngagement = {
	label: "Klien enterprise, Indonesia (nama dirahasiakan sesuai NDA)",
	title: "Delapan aplikasi bisnis dalam sekitar tujuh bulan",
	period: "Sejak Desember 2025",
	summary:
		"Rangkaian aplikasi bisnis internal yang dibangun dengan Power Apps (canvas), SharePoint, dan Power Automate, mencakup SDM, perjalanan dinas, administrasi karyawan, pengadaan, dan tata kelola perusahaan.",
	apps: [
		{ name: "Perjalanan dinas", detail: "Pengajuan dengan persetujuan berjenjang yang terstruktur." },
		{ name: "Manajemen cuti", detail: "Alur pengajuan dan persetujuan cuti." },
		{
			name: "Kode etik",
			detail: "Deklarasi dan tes pakta integritas serta benturan kepentingan, dengan user acceptance testing bersama tim Legal dan SDM.",
		},
		{ name: "Pengadaan pembelian langsung", detail: "Aplikasi untuk pengajuan pembelian langsung." },
		{ name: "Manajemen tamu", detail: "Dibangun dengan Power Apps, SharePoint, Microsoft Forms, Power Automate, dan Power BI." },
		{
			name: "Penomoran dan manajemen dokumen",
			detail:
				"Penomoran otomatis berdasarkan jenis dokumen dan tahun, alur pengajuan, sirkulasi, dan publikasi, serta dashboard Power BI, dilanjutkan dengan change request.",
		},
	],
	alsoDelivered: "Dokumen architecture review board dan desain solusi untuk program ini.",
	tools: ["Power Apps (canvas)", "SharePoint", "Power Automate", "Microsoft Forms", "Power BI"],
};
