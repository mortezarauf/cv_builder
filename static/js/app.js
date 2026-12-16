/* =========================================================
   Pro CV Builder — Open-Source Python Edition (static/js/app.js)
   ۱۲ قالب کامل + دوزبانه + A4/Letter + PDF اصلاح‌شده + Flask REST API
   ========================================================= */
const I18N = {
  fa: {
    brandTitle: 'رزومه‌ساز حرفه‌ای',
    brandSub: 'Python Open-Source Edition • A4 & Letter',
    btnTemplates: 'قالب‌ها',
    btnApplyFont: 'اعمال به همه',
    btnData: 'نمونه / بکاپ ▾',
    ddCloudSave: 'ذخیره در سرور پایتون (دریافت لینک)',
    ddFa: 'بارگذاری نمونه فارسی',
    ddEn: 'بارگذاری نمونه انگلیسی',
    ddExport: 'ذخیره بکاپ (JSON)',
    ddImport: 'بازگردانی بکاپ (JSON)',
    ddReset: 'بازنشانی به پیش‌فرض',
    btnPrint: 'چاپ',
    btnPdf: 'دانلود مستقیم PDF',
    pdfBuilding: 'در حال ساخت صفحه {n} از {t}...',
    pdfDone: 'فایل PDF با موفقیت دانلود شد!',
    pdfErr: 'خطا در ساخت PDF. لطفاً اتصال اینترنت را بررسی کنید یا از دکمه چاپ استفاده کنید.',
    cloudSaving: 'در حال ذخیره در سرور پایتون...',
    cloudSaved: 'رزومه در سرور پایتون ذخیره شد! لینک اختصاصی کپی شد.',
    cloudErr: 'خطا در ارتباط با سرور پایتون (/api/resumes).',
    cloudLoaded: 'رزومه ذخیره‌شده از سرور پایتون بارگذاری شد.',
    autosave: 'ذخیره خودکار فعال است',
    creatorCredit: 'ساخته شده توسط مرتضی رئوف',
    singleMode: 'تک‌صفحه‌ای',
    multiMode: 'چندصفحه‌ای',
    density: { compact: 'فشرده', normal: 'استاندارد', relaxed: 'باز' },
    tabs: { templates: 'قالب‌ها', basic: 'پایه و عکس', summary: 'خلاصه', education: 'تحصیلات', experience: 'سوابق شغلی', skillsLang: 'مهارت و زبان', references: 'معرف‌ها', socials: 'شبکه اجتماعی' },
    headings: { contact: 'اطلاعات تماس', summary: 'خلاصه رزومه', personalStatement: 'معرفی فردی', education: 'سوابق تحصیلی', experience: 'سوابق شغلی', skills: 'مهارت‌ها', hobbies: 'علایق و سرگرمی‌ها', languages: 'زبان‌ها', references: 'معرف‌ها', socials: 'شبکه اجتماعی', duties: 'وظایف و دستاوردها', email: 'ایمیل', phone: 'موبایل', address: 'آدرس', website: 'وب‌سایت', birthDate: 'متولد', maritalStatus: 'وضعیت تأهل', orientation: 'گرایش', university: 'دانشگاه', gpa: 'معدل', reading: 'مهارت خواندن', writing: 'مهارت نوشتن', speaking: 'مهارت گفتاری', listening: 'مهارت شنیداری' },
    form: { styleTitle: 'تنظیمات ظاهر و صفحه‌بندی این بخش', inheritFont: 'پیروی از فونت کلی', alignRight: 'راست', alignCenter: 'وسط', alignLeft: 'چپ', alignJustify: 'جاستیفای', fontSize: 'اندازه فونت', keepTogether: 'اگر جا نشد، کل این بخش یکجا برود صفحه بعد', breakBefore: 'شروع این بخش از صفحه جدید (Page Break)', photoBox: 'عکس پروفایل دایره‌ای', uploadPhoto: 'آپلود / تغییر عکس', removePhoto: 'حذف عکس', clickPhoto: 'کلیک برای عکس', photoSize: 'اندازه دایره', photoZoom: 'بزرگ‌نمایی', photoX: 'موقعیت افقی', photoY: 'موقعیت عمودی', fullName: 'نام و نام خانوادگی', jobTitle: 'عنوان شغلی', email: 'ایمیل', phone: 'شماره تماس', address: 'آدرس', website: 'وب‌سایت / پورتفولیو', birthDate: 'تاریخ تولد', maritalStatus: 'وضعیت تأهل', summaryText: 'متن خلاصه رزومه', addEdu: '+ افزودن سابقه تحصیلی', degree: 'مقطع و رشته', orientation: 'گرایش', university: 'موسسه / دانشگاه', location: 'شهر / استان', period: 'بازه زمانی', gpa: 'معدل', addExp: '+ افزودن سابقه شغلی', company: 'سازمان / شرکت', descHint: 'شرح وظایف و دستاوردها (هر خط یک مورد بولت‌دار در قالب‌های مدرن)', skillsTitle: 'مهارت‌ها (سطح مهارت در قالب خلاقانه قابل کلیک است)', addSkillPh: 'عنوان مهارت جدید...', hobbiesTitle: 'علایق و سرگرمی‌ها', addHobbyPh: 'مثلاً عکاسی، مطالعه، کوهنوردی...', addBtn: 'افزودن', addLang: '+ افزودن زبان', langName: 'نام زبان', levelText: 'سطح متنی (مثلاً مسلط، متوسط)', addRef: '+ افزودن معرف', refName: 'نام معرف', refRole: 'سمت و سازمان', socialsQuickAdd: 'افزودن سریع شبکه اجتماعی', socialPlatform: 'پلتفرم', socialHandle: 'آی‌دی یا لینک', socialLabel: 'عنوان دلخواه (اختیاری)', showLabel: 'نمایش عنوان کنار آی‌دی', iconPosition: 'موقعیت آیکون شبکه‌های اجتماعی', iconRight: 'سمت راست', iconLeft: 'سمت چپ', remove: 'حذف', filterPhoto: 'عکس پروفایل:', filterPages: 'تعداد صفحه:', all: 'همه', withPhoto: 'با عکس', noPhoto: 'بدون عکس', singlePage: 'تک‌صفحه‌ای', multiPage: 'چندصفحه‌ای', selected: 'انتخاب شده', pageModeLabel: 'حالت صفحه‌بندی این قالب:', overflowWarn: 'محتوای این قالب تک‌صفحه‌ای کمی از ۱ صفحه بیشتر شده است.', autoFitOn: 'تناسب خودکار در ۱ صفحه فعال است (لغو)', autoFitOff: 'تناسب خودکار در ۱ صفحه', switchMulti: 'تبدیل به چندصفحه‌ای', pageOf: 'صفحه {n} از {t}', resetTitle: 'بازنشانی اطلاعات رزومه', resetDesc: 'آیا مطمئن هستید که می‌خواهید اطلاعات فعلی را به نمونه پیش‌فرض برگردانید؟', cancel: 'انصراف', confirm: 'بله، بازنشانی شود', tplModalTitle: 'انتخاب قالب رزومه' }
  },
  en: {
    brandTitle: 'Pro CV Builder',
    brandSub: 'Python Open-Source Edition • A4 & Letter',
    btnTemplates: 'Templates',
    btnApplyFont: 'Apply to All',
    btnData: 'Sample / Backup ▾',
    ddCloudSave: 'Save to Python Server (Get Link)',
    ddFa: 'Load Persian Sample',
    ddEn: 'Load English Sample',
    ddExport: 'Export Backup (JSON)',
    ddImport: 'Import Backup (JSON)',
    ddReset: 'Reset to Default',
    btnPrint: 'Print',
    btnPdf: 'Download PDF',
    pdfBuilding: 'Rendering page {n} of {t}...',
    pdfDone: 'PDF downloaded successfully!',
    pdfErr: 'PDF export failed. Check your connection or use the Print button.',
    cloudSaving: 'Saving to Python server...',
    cloudSaved: 'Saved to Python server! Shareable link copied.',
    cloudErr: 'Failed to save to Python server (/api/resumes).',
    cloudLoaded: 'Loaded saved resume from Python server.',
    autosave: 'Auto-save enabled',
    creatorCredit: 'Created by Morteza Rauf',
    singleMode: 'Single Page',
    multiMode: 'Multi Page',
    density: { compact: 'Compact', normal: 'Standard', relaxed: 'Relaxed' },
    tabs: { templates: 'Templates', basic: 'Basic & Photo', summary: 'Summary', education: 'Education', experience: 'Experience', skillsLang: 'Skills & Lang', references: 'References', socials: 'Social Media' },
    headings: { contact: 'CONTACT', summary: 'PROFILE', personalStatement: 'PERSONAL STATEMENT', education: 'EDUCATION', experience: 'WORK EXPERIENCE', skills: 'SKILLS', hobbies: 'HOBBIES & INTERESTS', languages: 'LANGUAGES', references: 'REFERENCE', socials: 'SOCIAL MEDIA', duties: 'Responsibilities & Achievements', email: 'Email', phone: 'Phone', address: 'Address', website: 'Website', birthDate: 'Born', maritalStatus: 'Status', orientation: 'Focus', university: 'University', gpa: 'GPA', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', listening: 'Listening' },
    form: { styleTitle: 'Section Style & Pagination', inheritFont: 'Inherit Global Font', alignRight: 'Right', alignCenter: 'Center', alignLeft: 'Left', alignJustify: 'Justify', fontSize: 'Font Size', keepTogether: 'Keep entire section together on next page if it overflows', breakBefore: 'Start this section on a new page (Page Break)', photoBox: 'Circular Profile Photo', uploadPhoto: 'Upload / Change Photo', removePhoto: 'Remove', clickPhoto: 'Click for Photo', photoSize: 'Circle Size', photoZoom: 'Zoom', photoX: 'Horizontal Pos', photoY: 'Vertical Pos', fullName: 'Full Name', jobTitle: 'Job Title', email: 'Email', phone: 'Phone', address: 'Address', website: 'Website / Portfolio', birthDate: 'Date of Birth', maritalStatus: 'Marital Status', summaryText: 'Professional Summary', addEdu: '+ Add Education', degree: 'Degree / Major', orientation: 'Specialization / Honours', university: 'Institution / University', location: 'City / Country', period: 'Period', gpa: 'GPA / Grade', addExp: '+ Add Work Experience', company: 'Company / Organization', descHint: 'Responsibilities & achievements (each line becomes a bullet)', skillsTitle: 'Skills (click level bars in Creative template)', addSkillPh: 'Add a new skill...', hobbiesTitle: 'Hobbies & Interests', addHobbyPh: 'e.g. Photography, Reading...', addBtn: 'Add', addLang: '+ Add Language', langName: 'Language', levelText: 'Proficiency (e.g. Fluent, Native)', addRef: '+ Add Reference', refName: 'Reference Name', refRole: 'Role & Company', socialsQuickAdd: 'Quick Add Social Platform', socialPlatform: 'Platform', socialHandle: 'Username or URL', socialLabel: 'Custom Label (optional)', showLabel: 'Show label next to handle', iconPosition: 'Social Icons Position', iconRight: 'Right Side', iconLeft: 'Left Side', remove: 'Remove', filterPhoto: 'Photo:', filterPages: 'Pages:', all: 'All', withPhoto: 'With Photo', noPhoto: 'Without Photo', singlePage: 'Single Page', multiPage: 'Multi Page', selected: 'Selected', pageModeLabel: 'Template Page Mode:', overflowWarn: 'Content slightly exceeds 1 page in this single-page template.', autoFitOn: 'Auto-fit to 1 page active (Disable)', autoFitOff: 'Auto-fit to 1 Page', switchMulti: 'Switch to Multi-Page', pageOf: 'Page {n} of {t}', resetTitle: 'Reset Resume Data', resetDesc: 'Are you sure you want to reset all fields back to the default sample?', cancel: 'Cancel', confirm: 'Yes, Reset', tplModalTitle: 'Choose Resume Template' }
  }
};

const FONTS = [
  { id: 'Vazirmatn', label: 'وزیرمتن (Vazirmatn)' },
  { id: 'Estedad', label: 'استعداد (Estedad)' },
  { id: 'Sahel', label: 'ساحل (Sahel)' },
  { id: 'Shabnam', label: 'شبنم (Shabnam)' },
  { id: 'Samim', label: 'صمیم (Samim)' },
  { id: 'Noto Naskh Arabic', label: 'نوتو نسخ (Noto Naskh)' },
  { id: 'Rubik', label: 'روبیک (Rubik)' },
  { id: 'Lalezar', label: 'لاله‌زار (Lalezar)' },
  { id: 'Inter', label: 'Inter (English)' },
  { id: 'Montserrat', label: 'Montserrat (English)' },
  { id: 'Playfair Display', label: 'Playfair Display' }
];

const TEMPLATES = [
  { id: 'classic-blue', hasPhoto: true, pageType: 'multi', defaultAccent: '#2589d0', nameFa: 'کلاسیک آبی (سردر خاکستری)', descFa: 'قالب استاندارد چندصفحه‌ای با سردر خاکستری وسط‌چین و سوابق دو ستونه', nameEn: 'Classic Blue (Gray Header)', descEn: 'Multi-page classic resume with centered header and 2-column experience' },
  { id: 'modern-navy', hasPhoto: true, pageType: 'single', defaultAccent: '#163853', nameFa: 'مدرن سایدبار سرمه‌ای', descFa: 'قالب تک‌صفحه‌ای شیک با سایدبار رنگی تمام‌قد و تایم‌لاین عمودی', nameEn: 'Modern Navy Sidebar', descEn: 'Sleek single-page layout with full-height sidebar and vertical timeline' },
  { id: 'charcoal-minimal', hasPhoto: true, pageType: 'single', defaultAccent: '#333333', nameFa: 'مینیمال ذغالی (سایدبار تیره)', descFa: 'قالب تک‌صفحه‌ای تمیز با نام در سایدبار و آیکون‌های دایره‌ای سفید', nameEn: 'Minimal Charcoal Sidebar', descEn: 'Clean single-page template with dark sidebar and crisp typography' },
  { id: 'teal-creative', hasPhoto: true, pageType: 'both', defaultAccent: '#1d4b46', nameFa: 'خلاقانه سبز کله‌غازی (دو ستونه)', descFa: 'قالب دو ستونه با نوار سطح مهارت، فوتر شبکه اجتماعی و حالت ۱ یا چند صفحه‌ای', nameEn: 'Creative Teal (Two-Column)', descEn: 'Two-column layout with skill level bars, social footer & 1/multi-page toggle' },
  { id: 'amber-editorial', hasPhoto: true, pageType: 'multi', defaultAccent: '#d97706', nameFa: 'مدرن نارنجی (تک‌ستونه کلاسیک)', descFa: 'قالب چندصفحه‌ای شیک با برچسب تاریخ نارنجی، مهارت‌های کادردار و سرگرمی‌ها', nameEn: 'Amber Editorial (Multi-Page)', descEn: 'Refined multi-page layout with amber date badges, outlined skill tags & hobbies' },
  { id: 'coventry-navy', hasPhoto: false, pageType: 'multi', defaultAccent: '#1d4e9e', nameFa: 'کلاسیک انگلیسی سرمه‌ای (بدون عکس)', descFa: 'قالب استاندارد چندصفحه‌ای بدون عکس با نوار عنوان رنگی و امتیازدهی ۱۰ نقطه‌ای', nameEn: 'UK Classic Navy (No Photo)', descEn: 'Clean multi-page photo-free CV with accent banner and 10-dot skill ratings' },
  { id: 'wells-red', hasPhoto: false, pageType: 'both', defaultAccent: '#be3a42', nameFa: 'کلاسیک زرشکی دو ستونه (بدون عکس)', descFa: 'قالب دو ستونه بدون عکس با کادر نام، خط جداکننده عمودی و حالت ۱ یا چند صفحه‌ای', nameEn: 'Wells Crimson Two-Column (No Photo)', descEn: 'Photo-free layout with framed name, vertical divider & 1/multi-page toggle' },
  { id: 'chester-blue', hasPhoto: false, pageType: 'multi', defaultAccent: '#1b52d6', nameFa: 'چستر آبی بنردار (بدون عکس)', descFa: 'قالب چندصفحه‌ای مدرن با بنر رنگی گرافیکی، بخش تماس مجزا و تایپوگرافی خوانا', nameEn: 'Chester Blue Banner (No Photo)', descEn: 'Modern multi-page photo-free CV with bold blue banner and crisp typography' },
  { id: 'boudica-slate', hasPhoto: false, pageType: 'single', defaultAccent: '#3b6978', nameFa: 'بودیکا مدرن دو ستونه (بدون عکس)', descFa: 'قالب شیک و مدرن با نوار عمودی آیکون‌های تماس، برچسب عنوان رنگی و پس‌زمینه ملایم', nameEn: 'Boudica Modern Slate (No Photo)', descEn: 'Clean two-column photo-free CV with vertical icon strip and accent title pills' },
  { id: 'simple-minimal', hasPhoto: false, pageType: 'multi', defaultAccent: '#64748b', nameFa: 'ساده و مینیمال (بدون عکس)', descFa: 'قالب استاندارد، خوانا و مینیمال با سردر وسط‌چین، خط جداکننده دوگانه و تایپوگرافی شفاف', nameEn: 'Simple Minimalist (No Photo)', descEn: 'Clean, ATS-friendly single-column CV with centered header and crisp typography' },
  { id: 'oliver-diagonal', hasPhoto: true, pageType: 'multi', defaultAccent: '#1e6082', nameFa: 'مدرن سایدبار مورب (با عکس)', descFa: 'قالب مدرن دو ستونه با قاب عکس مورب در بالای سایدبار رنگی و نوار آبی اطلاعات تماس', nameEn: 'Modern Diagonal Sidebar (With Photo)', descEn: 'Bold two-column CV with angled portrait header, tinted contact strip and timeline' },
  { id: 'oxford-classic', hasPhoto: false, pageType: 'multi', defaultAccent: '#1e332e', nameFa: 'آکسفورد کلاسیک (بدون عکس)', descFa: 'قالب استاندارد آکسفورد با سردر خاکستری ملایم، چیدمان تیتر کناری و جداکننده‌های خطی', nameEn: 'Oxford Classic (No Photo)', descEn: 'Refined Oxford multi-page CV with soft gray header, side section labels and clean rules' }
];

const SOCIAL_PLATFORMS = [
  { id: 'instagram', label: 'Instagram' }, { id: 'telegram', label: 'Telegram' }, { id: 'linkedin', label: 'LinkedIn' },
  { id: 'github', label: 'GitHub' }, { id: 'whatsapp', label: 'WhatsApp' }, { id: 'twitter', label: 'X / Twitter' },
  { id: 'youtube', label: 'YouTube' }, { id: 'behance', label: 'Behance / Dribbble' }, { id: 'website', label: 'Website' }, { id: 'custom', label: 'Custom' }
];

const DEFAULT_SECTION_STYLES = {
  header:     { font: 'inherit', align: 'center',  fontSize: 11.5, keepTogether: true,  breakBefore: false },
  summary:    { font: 'inherit', align: 'justify', fontSize: 11.5, keepTogether: true,  breakBefore: false },
  education:  { font: 'inherit', align: 'right',   fontSize: 11,   keepTogether: true,  breakBefore: false },
  experience: { font: 'inherit', align: 'right',   fontSize: 11,   keepTogether: false, breakBefore: false },
  skills:     { font: 'inherit', align: 'right',   fontSize: 11,   keepTogether: true,  breakBefore: false },
  hobbies:    { font: 'inherit', align: 'right',   fontSize: 11,   keepTogether: true,  breakBefore: false },
  languages:  { font: 'inherit', align: 'right',   fontSize: 11,   keepTogether: true,  breakBefore: false },
  references: { font: 'inherit', align: 'right',   fontSize: 11,   keepTogether: false, breakBefore: false },
  socials:    { font: 'inherit', align: 'right',   fontSize: 11.5, keepTogether: true,  breakBefore: false, iconPos: 'right' }
};

const SAMPLE_FA = {
  uiLang: 'fa', templateId: 'classic-blue', pageSize: 'a4', autoFitSingle: true,
  theme: { globalFont: 'Vazirmatn', accentColor: '#2589d0', density: 'normal', faDigits: true },
  personal: { fullName: 'آرش کاظمی', jobTitle: 'مهندس نرم‌افزار و طراح رابط کاربری', email: 'arash.kazemi.demo@example.com', phone: '(+98)9120001234', address: 'تهران، خیابان ولیعصر، پلاک ۱۲۰', website: 'arashkazemi.example.com', birthDate: '1375/05/14', maritalStatus: 'مجرد', photo: '', photoSize: 108, photoZoom: 1, photoX: 50, photoY: 50 },
  summary: 'مهندس نرم‌افزار و طراح رابط کاربری با بیش از ۵ سال تجربه در طراحی و پیاده‌سازی وب‌اپلیکیشن‌های مدرن و واکنش‌گرا. مسلط به معماری فرانت‌اند، بهینه‌سازی عملکرد صفحات وب و تجربه کاربری (UX). علاقه‌مند به حل مسائل پیچیده فنی، کار تیمی چابک و یادگیری فناوری‌های روز.',
  education: [{ id: 'edu-1', degree: 'کارشناسی مهندسی کامپیوتر', orientation: 'هوش مصنوعی و نرم‌افزار', university: 'دانشگاه صنعتی نمونه تهران', location: 'تهران', period: 'مهر 1394 - تیر 1398', gpa: '17.85' }],
  experience: [
    { id: 'exp-1', title: 'توسعه‌دهنده ارشد فرانت‌اند', company: 'شرکت فناوری ابرآوا (نمونه)', location: 'تهران', period: 'فروردین 1401 - اکنون', description: 'طراحی و پیاده‌سازی داشبوردهای مدیریتی با React و TypeScript برای بیش از ۵۰ هزار کاربر فعال\nکاهش ۴۰ درصدی زمان بارگذاری صفحات اصلی با بهینه‌سازی کد و کشینگ\nمنتورینگ توسعه‌دهندگان جونیور و برگزاری جلسات منظم بازبینی کد (Code Review)' },
    { id: 'exp-2', title: 'طراح رابط کاربری و توسعه‌دهنده وب', company: 'استودیو دیجیتال پارس‌وب (نمونه)', location: 'تهران', period: 'شهریور 1398 - اسفند 1400', description: 'طراحی سیستم دیزاین (Design System) یکپارچه برای ۶ محصول وب و موبایل\nهمکاری نزدیک با تیم محصول برای بهبود تجربه کاربری و افزایش ۲۵ درصدی نرخ تبدیل' }
  ],
  skills: ['JavaScript / TypeScript', 'React & Next.js', 'طراحی رابط کاربری (UI/UX)', 'HTML5 & CSS3 / Tailwind', 'Git و کنترل نسخه', 'معماری REST API', 'بهینه‌سازی عملکرد وب', 'تست‌نویسی خودکار'],
  skillLevels: {}, coventryLevels: {}, templatePageModes: {},
  hobbies: ['مطالعه کتاب‌های فناوری', 'کوهنوردی و طبیعت‌گردی', 'عکاسی خیابانی'],
  languages: [
    { id: 'lang-1', name: 'انگلیسی', levelText: 'پیشرفته', reading: 5, writing: 4, speaking: 4, listening: 5 },
    { id: 'lang-2', name: 'آلمانی', levelText: 'مقدماتی', reading: 2, writing: 2, speaking: 2, listening: 2 }
  ],
  references: [
    { id: 'ref-1', name: 'مهندس سارا رضایی', role: 'مدیر فنی شرکت فناوری ابرآوا (نمونه)', email: 'sara.rezaei@example.com', phone: '09120005678' },
    { id: 'ref-2', name: 'دکتر بهرام نوری', role: 'استاد راهنما و مشاور فناوری (نمونه)', email: 'b.nouri@example.com', phone: '09120009012' }
  ],
  socials: [
    { id: 'soc-1', platform: 'linkedin', handle: 'in/arash-kazemi-demo', label: 'لینکدین', showLabel: false },
    { id: 'soc-2', platform: 'github', handle: 'arash-kazemi-demo', label: 'گیت‌هاب', showLabel: false }
  ],
  sectionStyles: JSON.parse(JSON.stringify(DEFAULT_SECTION_STYLES))
};

const SAMPLE_EN = {
  uiLang: 'en', templateId: 'modern-navy', pageSize: 'a4', autoFitSingle: true,
  theme: { globalFont: 'Inter', accentColor: '#163853', density: 'normal', faDigits: false },
  personal: { fullName: 'RICHARD SANCHEZ', jobTitle: 'MARKETING MANAGER', email: 'hello@reallygreatsite.com', phone: '+123-456-7890', address: '123 Anywhere St., Any City', website: 'www.reallygreatsite.com', birthDate: '', maritalStatus: '', photo: '', photoSize: 112, photoZoom: 1, photoX: 50, photoY: 50 },
  summary: 'Seasoned Marketing Manager with 7+ years of experience developing comprehensive digital strategies, leading cross-functional teams, and driving measurable brand growth across international markets.',
  education: [
    { id: 'edu-e1', degree: 'Master of Business Management', orientation: 'Honours', university: 'Wardiere University', location: 'London', period: '2029 - 2030', gpa: 'Merit' },
    { id: 'edu-e2', degree: 'Bachelor of Business', orientation: 'First-class honours', university: 'Wardiere University', location: 'London', period: '2025 - 2029', gpa: '3.8 / 4.0' }
  ],
  experience: [
    { id: 'exp-e1', title: 'Marketing Manager & Specialist', company: 'Borcelle Studio', location: 'New York', period: '2030 - PRESENT', description: 'Develop and execute comprehensive marketing strategies and campaigns.\nLead and mentor a high-performing marketing team.\nMonitor brand consistency across digital channels.' },
    { id: 'exp-e2', title: 'Marketing Manager & Specialist', company: 'Fauget Studio', location: 'Chicago', period: '2025 - 2029', description: 'Manage marketing budget and optimize ROI.\nOversee market research to identify trends and competitor strategies.' }
  ],
  skills: ['Project Management', 'Public Relations', 'Teamwork', 'Time Management', 'Leadership', 'Effective Communication', 'Critical Thinking'],
  skillLevels: {}, coventryLevels: {}, templatePageModes: {},
  hobbies: ['Avid rock climber', 'Photography', 'Playing badminton'],
  languages: [
    { id: 'lang-e1', name: 'English', levelText: 'Fluent', reading: 5, writing: 5, speaking: 5, listening: 5 },
    { id: 'lang-e2', name: 'French', levelText: 'Fluent', reading: 4, writing: 4, speaking: 4, listening: 4 }
  ],
  references: [
    { id: 'ref-e1', name: 'Estelle Darcy', role: 'Wardiere Inc. / CTO', email: 'hello@reallygreatsite.com', phone: '123-456-7890' },
    { id: 'ref-e2', name: 'Harper Richard', role: 'Wardiere Inc. / CEO', email: 'hello@reallygreatsite.com', phone: '123-456-7890' }
  ],
  socials: [
    { id: 'soc-e1', platform: 'linkedin', handle: 'in/richardsanchez', label: 'LinkedIn', showLabel: false },
    { id: 'soc-e2', platform: 'instagram', handle: 'richard.marketing', label: 'Instagram', showLabel: false }
  ],
  sectionStyles: {
    ...JSON.parse(JSON.stringify(DEFAULT_SECTION_STYLES)),
    education:  { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: true,  breakBefore: false },
    experience: { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: false, breakBefore: false },
    skills:     { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: true,  breakBefore: false },
    hobbies:    { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: true,  breakBefore: false },
    languages:  { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: true,  breakBefore: false },
    references: { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: false, breakBefore: false },
    socials:    { font: 'inherit', align: 'left', fontSize: 10.5, keepTogether: true,  breakBefore: false, iconPos: 'right' }
  }
};

const STORAGE_KEY = 'pro_cv_builder_python_gh_v2';
let cvData = null, activeTab = 'basic', zoomLevel = 0.85, filterPhoto = 'all', filterPages = 'all';

function mergeWithDefaults(parsed) {
  const base = JSON.parse(JSON.stringify(SAMPLE_FA));
  const merged = {
    ...base, ...parsed,
    theme: { ...base.theme, ...(parsed.theme || {}) },
    personal: { ...base.personal, ...(parsed.personal || {}) },
    skillLevels: parsed.skillLevels || {}, coventryLevels: parsed.coventryLevels || {}, templatePageModes: { ...(parsed.templatePageModes || {}) },
    hobbies: Array.isArray(parsed.hobbies) ? parsed.hobbies : [...base.hobbies],
    socials: Array.isArray(parsed.socials) ? parsed.socials : [...base.socials],
    sectionStyles: { ...JSON.parse(JSON.stringify(DEFAULT_SECTION_STYLES)), ...(parsed.sectionStyles || {}) }
  };
  if (!merged.sectionStyles.socials.iconPos) merged.sectionStyles.socials.iconPos = 'right';
  return merged;
}

function loadData() {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? mergeWithDefaults(JSON.parse(raw)) : JSON.parse(JSON.stringify(SAMPLE_FA)); }
  catch (e) { return JSON.parse(JSON.stringify(SAMPLE_FA)); }
}
function saveData() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData)); } catch (e) {} }

async function saveToPythonServer() {
  const d = I18N[cvData.uiLang]; showToast(d.cloudSaving);
  try {
    const res = await fetch('/api/resumes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data: cvData }) });
    const json = await res.json();
    if (!res.ok || !json.ok || !json.id) throw new Error(json.error || 'Save failed');
    const shareUrl = `${window.location.origin}${window.location.pathname}?cv=${encodeURIComponent(json.id)}`;
    window.history.replaceState({}, '', `?cv=${encodeURIComponent(json.id)}`);
    const ta = document.createElement('textarea'); ta.value = shareUrl; ta.style.cssText = 'position:fixed;left:-9999px;';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
    showToast(d.cloudSaved);
  } catch (err) { console.error(err); showToast(d.cloudErr); }
}

async function tryLoadFromPythonServer() {
  const id = new URLSearchParams(window.location.search).get('cv');
  if (!id) return false;
  try {
    const res = await fetch(`/api/resumes/${encodeURIComponent(id)}`);
    const json = await res.json();
    if (res.ok && json.ok && json.data) { cvData = mergeWithDefaults(json.data); saveData(); showToast(I18N[cvData.uiLang].cloudLoaded); return true; }
  } catch (e) {}
  return false;
}

function esc(str) { return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function toPersianDigits(str) { const map = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹']; return String(str).replace(/[0-9]/g, d => map[Number(d)]); }
function fmt(str, isCodeOrEmail = false) { const s = esc(str); return (isCodeOrEmail || !cvData.theme.faDigits || cvData.uiLang !== 'fa') ? s : toPersianDigits(s); }
function showToast(msg) { const el = document.getElementById('toast-box'); el.textContent = msg; el.classList.add('show'); clearTimeout(window._toastTimer); window._toastTimer = setTimeout(() => el.classList.remove('show'), 3000); }
function getSecStyle(key) {
  const s = (cvData.sectionStyles && cvData.sectionStyles[key]) || DEFAULT_SECTION_STYLES[key] || { font: 'inherit', align: 'right', fontSize: 11 };
  const fontFamily = s.font === 'inherit' ? `'${cvData.theme.globalFont}', sans-serif` : `'${s.font}', '${cvData.theme.globalFont}', sans-serif`;
  const flexJustify = s.align === 'center' ? 'center' : (s.align === 'left' ? (cvData.uiLang === 'fa' ? 'flex-end' : 'flex-start') : (cvData.uiLang === 'fa' ? 'flex-start' : 'flex-end'));
  return { ...s, fontFamily, flexJustify, css: `font-family:${fontFamily};text-align:${s.align};font-size:${s.fontSize}px;` };
}
function getIconSvg(type, size = 13, color = 'currentColor') {
  const c = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block;flex-shrink:0;"`;
  switch (type) {
    case 'phone': return `<svg ${c}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    case 'email': return `<svg ${c}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    case 'address': return `<svg ${c}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    case 'website': return `<svg ${c}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
    case 'instagram': return `<svg ${c}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`;
    case 'telegram': return `<svg ${c}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`;
    case 'linkedin': return `<svg ${c}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;
    case 'github': return `<svg ${c}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`;
    case 'whatsapp': return `<svg ${c}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
    case 'twitter': return `<svg ${c}><path d="M4 4l16 16"/><path d="M20 4L4 20"/></svg>`;
    case 'youtube': return `<svg ${c}><rect width="20" height="14" x="2" y="5" rx="3"/><polygon points="10 9 15 12 10 15 10 9" fill="${color}"/></svg>`;
    case 'behance': return `<svg ${c}><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>`;
    default: return `<svg ${c}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
  }
}
function renderAvatarHtml(sizeOverride, borderStyle = '3px solid #ffffff') {
  const p = cvData.personal, sz = sizeOverride || p.photoSize || 104, d = I18N[cvData.uiLang].form;
  const inner = p.photo ? `<img src="${p.photo}" alt="Profile" style="object-position:${p.photoX}% ${p.photoY}%;transform:scale(${p.photoZoom});" />` : `<div class="avatar-placeholder"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg><span>${d.clickPhoto}</span></div>`;
  return `<div class="avatar-circle" onclick="document.getElementById('avatar-file-input').click()" style="width:${sz}px;height:${sz}px;border:${borderStyle};box-shadow:0 4px 12px rgba(15,23,42,0.14);">${inner}</div>`;
}
function renderSocialItemHtml(s, opts = {}) {
  const iconPos = (cvData.sectionStyles.socials && cvData.sectionStyles.socials.iconPos) || 'right';
  const color = opts.color || '#1e293b', iconBg = opts.iconBg || 'transparent', iconColor = opts.iconColor || color, iconSize = opts.iconSize || 13;
  const circleStyle = iconBg !== 'transparent' ? `width:${iconSize + 8}px;height:${iconSize + 8}px;border-radius:50%;background:${iconBg};display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;` : `display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;`;
  const iconEl = `<span style="${circleStyle}">${getIconSvg(s.platform, iconSize, iconColor)}</span>`;
  const labelPart = (s.showLabel && s.label) ? `<span style="opacity:0.85;margin-inline-end:4px;">${fmt(s.label)}:</span>` : '';
  const textEl = `<span style="color:${color};">${labelPart}<span class="ltr-token">${esc(s.handle)}</span></span>`;
  return `<span style="display:inline-flex;align-items:center;gap:6px;direction:ltr;">${iconPos === 'right' ? `${textEl}${iconEl}` : `${iconEl}${textEl}`}</span>`;
}
function splitBullets(text) { return !text ? [] : String(text).split(/\r?\n/).map(l => l.trim()).filter(Boolean); }

function applyThemeVars() {
  const root = document.documentElement, isLetter = cvData.pageSize === 'letter';
  root.style.setProperty('--page-w', isLetter ? '215.9mm' : '210mm');
  root.style.setProperty('--page-h', isLetter ? '279.4mm' : '297mm');
  root.style.setProperty('--accent', cvData.theme.accentColor || '#2589d0');
  if (cvData.theme.density === 'compact') { root.style.setProperty('--page-pad', '9mm'); root.style.setProperty('--sec-gap', '9px'); root.style.setProperty('--row-gap', '6px'); root.style.setProperty('--body-lh', '1.48'); }
  else if (cvData.theme.density === 'relaxed') { root.style.setProperty('--page-pad', '16mm'); root.style.setProperty('--sec-gap', '18px'); root.style.setProperty('--row-gap', '13px'); root.style.setProperty('--body-lh', '1.8'); }
  else { root.style.setProperty('--page-pad', '13mm'); root.style.setProperty('--sec-gap', '14px'); root.style.setProperty('--row-gap', '10px'); root.style.setProperty('--body-lh', '1.65'); }
  document.documentElement.lang = cvData.uiLang; document.documentElement.dir = cvData.uiLang === 'fa' ? 'rtl' : 'ltr';
  document.body.style.fontFamily = cvData.uiLang === 'fa' ? `'Vazirmatn', 'Inter', sans-serif` : `'Inter', 'Vazirmatn', sans-serif`;
  const pagesWrap = document.getElementById('pages-wrapper'); if (pagesWrap) pagesWrap.style.transform = `scale(${zoomLevel})`;
  document.getElementById('zoom-label').textContent = Math.round(zoomLevel * 100) + '%';
}

function syncToolbarUI() {
  const d = I18N[cvData.uiLang];
  document.getElementById('ui-brand-title').textContent = d.brandTitle; document.getElementById('ui-brand-sub').textContent = d.brandSub;
  document.getElementById('ui-btn-templates').textContent = d.btnTemplates; document.getElementById('ui-btn-apply-font').textContent = d.btnApplyFont;
  document.getElementById('ui-btn-data').textContent = d.btnData; document.getElementById('ui-dd-cloud').textContent = d.ddCloudSave;
  document.getElementById('ui-dd-fa').textContent = d.ddFa; document.getElementById('ui-dd-en').textContent = d.ddEn;
  document.getElementById('ui-btn-print').textContent = d.btnPrint;
  document.getElementById('ui-btn-pdf').textContent = d.btnPdf; document.getElementById('ui-autosave').textContent = d.autosave;
  const creditEl = document.getElementById('ui-creator-credit'); if (creditEl) creditEl.textContent = d.creatorCredit;
  document.getElementById('ui-page-dim').textContent = cvData.pageSize === 'letter' ? 'US Letter (215.9×279.4mm)' : 'A4 (210×297mm)';
  document.getElementById('btn-lang-fa').classList.toggle('active', cvData.uiLang === 'fa'); document.getElementById('btn-lang-en').classList.toggle('active', cvData.uiLang === 'en');
  document.getElementById('btn-size-a4').classList.toggle('active', cvData.pageSize === 'a4'); document.getElementById('btn-size-letter').classList.toggle('active', cvData.pageSize === 'letter');
  const bS = document.getElementById('btn-mode-single'), bM = document.getElementById('btn-mode-multi'), curMode = getCurrentPageMode();
  bS.textContent = d.singleMode; bM.textContent = d.multiMode; bS.classList.toggle('active', curMode === 'single'); bM.classList.toggle('active', curMode !== 'single');
  document.getElementById('global-font-select').innerHTML = FONTS.map(f => `<option value="${f.id}" ${cvData.theme.globalFont === f.id ? 'selected' : ''}>${f.label}</option>`).join('');
  document.getElementById('density-select').innerHTML = ['compact', 'normal', 'relaxed'].map(k => `<option value="${k}" ${cvData.theme.density === k ? 'selected' : ''}>${d.density[k]}</option>`).join('');
  document.getElementById('accent-color-input').value = cvData.theme.accentColor || '#2589d0';
  document.getElementById('fa-digits-check').checked = !!cvData.theme.faDigits;
  document.getElementById('fa-digits-wrap').style.display = cvData.uiLang === 'fa' ? 'inline-flex' : 'none';
}

function setUiLang(lang) {
  cvData.uiLang = lang;
  if (lang === 'en' && ['Vazirmatn', 'Sahel', 'Shabnam', 'Samim', 'Estedad'].includes(cvData.theme.globalFont)) cvData.theme.globalFont = 'Inter';
  else if (lang === 'fa' && ['Inter', 'Montserrat', 'Playfair Display'].includes(cvData.theme.globalFont)) cvData.theme.globalFont = 'Vazirmatn';
  const defAlign = lang === 'fa' ? 'right' : 'left';
  ['education', 'experience', 'skills', 'hobbies', 'languages', 'references', 'socials'].forEach(k => { if (cvData.sectionStyles[k]) cvData.sectionStyles[k].align = defAlign; });
  saveData(); refreshAll();
}
function setPageSize(sz) { cvData.pageSize = sz; saveData(); refreshAll(); }
function getCurrentPageMode(id = cvData.templateId) {
  if (cvData.templatePageModes && cvData.templatePageModes[id]) return cvData.templatePageModes[id];
  const tpl = TEMPLATES.find(t => t.id === id); return (tpl && tpl.pageType === 'single') ? 'single' : 'multi';
}
function setTemplatePageMode(mode) { if (!cvData.templatePageModes) cvData.templatePageModes = {}; cvData.templatePageModes[cvData.templateId] = mode; saveData(); refreshAll(); if (isTemplatesModalOpen()) renderTemplatesModal(); }
function setGlobalFont(f) { cvData.theme.globalFont = f; saveData(); renderCV(); }
function applyGlobalFontToAll() { Object.keys(cvData.sectionStyles).forEach(k => cvData.sectionStyles[k].font = 'inherit'); saveData(); renderEditorForm(); renderCV(); showToast(cvData.uiLang === 'fa' ? 'فونت کلی روی تمام بخش‌ها اعمال شد.' : 'Global font applied to all sections.'); }
function setDensity(d) { cvData.theme.density = d; saveData(); applyThemeVars(); renderCV(); }
function setAccentColor(c) { cvData.theme.accentColor = c; saveData(); applyThemeVars(); renderCV(); }
function toggleFaDigits(v) { cvData.theme.faDigits = v; saveData(); renderCV(); }
function changeZoom(delta) { zoomLevel = Math.min(1.25, Math.max(0.45, Math.round((zoomLevel + delta) * 100) / 100)); applyThemeVars(); }
function toggleAutoFit() { cvData.autoFitSingle = !cvData.autoFitSingle; saveData(); renderCV(); }
function selectTemplate(id) { cvData.templateId = id; const tpl = TEMPLATES.find(t => t.id === id); if (tpl && tpl.defaultAccent) cvData.theme.accentColor = tpl.defaultAccent; saveData(); refreshAll(); closeTemplatesModal(); }
function isTemplatesModalOpen() { const el = document.getElementById('templates-modal'); return !!(el && el.classList.contains('open')); }
function openTemplatesModal() { renderTemplatesModal(); document.getElementById('templates-modal').classList.add('open'); document.body.classList.add('tpl-modal-open'); }
function closeTemplatesModal() { document.getElementById('templates-modal').classList.remove('open'); document.body.classList.remove('tpl-modal-open'); }
function handleTemplatesBackdropClick(e) { if (e.target && e.target.id === 'templates-modal') closeTemplatesModal(); }
function switchTab(tab) { if (tab === 'templates') { openTemplatesModal(); return; } activeTab = tab; renderTabs(); renderEditorForm(); }

function renderTabs() {
  const t = I18N[cvData.uiLang].tabs, keys = ['basic', 'summary', 'education', 'experience', 'skillsLang', 'references', 'socials'];
  document.getElementById('tabs-bar').innerHTML = `<button type="button" class="tab-btn tpl-trigger" onclick="openTemplatesModal()">🎨 ${t.templates}</button>` + keys.map(k => `<button type="button" class="tab-btn ${activeTab === k ? 'active' : ''}" onclick="switchTab('${k}')">${t[k]}</button>`).join('');
}

function renderStyleBar(secKey, showBreakControls = true) {
  const f = I18N[cvData.uiLang].form, st = cvData.sectionStyles[secKey] || DEFAULT_SECTION_STYLES[secKey];
  const fontOpts = `<option value="inherit" ${st.font === 'inherit' ? 'selected' : ''}>${f.inheritFont}</option>` + FONTS.map(fn => `<option value="${fn.id}" ${st.font === fn.id ? 'selected' : ''}>${fn.label}</option>`).join('');
  return `<div class="style-bar"><div class="style-bar-title"><span>${f.styleTitle}</span><span style="font-size:10.5px;font-weight:600;">${st.fontSize}px</span></div><div class="form-grid-2"><select class="form-select" onchange="updateSecStyle('${secKey}','font',this.value)">${fontOpts}</select><div class="align-btns"><button type="button" class="align-btn ${st.align === 'right' ? 'active' : ''}" onclick="updateSecStyle('${secKey}','align','right')">${f.alignRight}</button><button type="button" class="align-btn ${st.align === 'center' ? 'active' : ''}" onclick="updateSecStyle('${secKey}','align','center')">${f.alignCenter}</button><button type="button" class="align-btn ${st.align === 'left' ? 'active' : ''}" onclick="updateSecStyle('${secKey}','align','left')">${f.alignLeft}</button><button type="button" class="align-btn ${st.align === 'justify' ? 'active' : ''}" onclick="updateSecStyle('${secKey}','align','justify')">${f.alignJustify}</button></div></div><div class="flex-between"><span class="field-label">${f.fontSize}</span><input type="range" min="9" max="15" step="0.5" value="${st.fontSize}" style="flex:1;" oninput="updateSecStyle('${secKey}','fontSize',parseFloat(this.value))" /></div>${showBreakControls ? `<label class="check-row"><input type="checkbox" ${st.keepTogether ? 'checked' : ''} onchange="updateSecStyle('${secKey}','keepTogether',this.checked)" /><span>${f.keepTogether}</span></label><label class="check-row"><input type="checkbox" ${st.breakBefore ? 'checked' : ''} onchange="updateSecStyle('${secKey}','breakBefore',this.checked)" /><span>${f.breakBefore}</span></label>` : ''}</div>`;
}

function buildTemplateThumb(id) {
  const map = {
    'classic-blue': `<div style="padding:6px;display:flex;flex-direction:column;gap:4px;height:100%;"><div style="background:#f1f5f9;border-radius:4px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:3px;"><div style="width:18px;height:18px;border-radius:50%;background:#94a3b8;"></div><div style="width:45%;height:4px;background:#2589d0;"></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;flex:1;"><div style="background:#f8fafc;"></div><div style="background:#f8fafc;"></div></div></div>`,
    'modern-navy': `<div style="display:flex;height:100%;"><div style="width:34%;background:#163853;padding:6px;display:flex;flex-direction:column;align-items:center;"><div style="width:20px;height:20px;border-radius:50%;background:#cbd5e1;border:2px solid #fff;"></div></div><div style="flex:1;padding:8px;"><div style="width:65%;height:6px;background:#163853;"></div></div></div>`,
    'charcoal-minimal': `<div style="display:flex;height:100%;"><div style="width:34%;background:#333;padding:6px;display:flex;flex-direction:column;align-items:center;"><div style="width:20px;height:20px;border-radius:50%;background:#e2e8f0;"></div></div><div style="flex:1;padding:8px;"><div style="width:50%;height:4px;background:#64748b;"></div></div></div>`,
    'teal-creative': `<div style="display:flex;flex-direction:column;height:100%;"><div style="background:#1d4b46;padding:6px 8px;display:flex;align-items:center;gap:6px;"><div style="width:18px;height:18px;border-radius:50%;background:#cbd5e1;border:1.5px solid #c25e2a;"></div><div style="width:55%;height:4px;background:#fff;"></div></div><div style="height:8px;background:#d8efe9;"></div></div>`,
    'coventry-navy': `<div style="padding:7px 9px;display:flex;flex-direction:column;gap:5px;height:100%;"><div style="width:58%;height:6px;background:#475569;"></div><div style="width:42%;height:7px;background:#1d4e9e;"></div></div>`,
    'wells-red': `<div style="padding:6px 8px;display:flex;flex-direction:column;gap:5px;height:100%;"><div style="border:1px solid #94a3b8;padding:5px;display:flex;justify-content:center;"><div style="width:52%;height:5px;background:#be3a42;"></div></div></div>`,
    'chester-blue': `<div style="padding:6px 8px;"><div style="background:#1b52d6;padding:8px;"><div style="width:62%;height:5px;background:#fff;margin:auto;"></div></div></div>`,
    'boudica-slate': `<div style="padding:6px 8px;display:flex;gap:7px;height:100%;"><div style="width:32%;border-inline-start:6px solid #3b6978;"></div><div style="flex:1;"><div style="width:68%;height:6px;background:#3b6978;"></div></div></div>`,
    'simple-minimal': `<div style="padding:7px 9px;display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:52%;height:6px;background:#0f172a;"></div><div style="width:64%;height:4px;background:#64748b;"></div></div>`,
    'oliver-diagonal': `<div style="display:flex;height:100%;"><div style="width:32%;background:#1e6082;"><div style="height:34px;background:#cbd5e1;"></div></div><div style="flex:1;padding:6px;"><div style="width:72%;height:6px;background:#1e6082;"></div></div></div>`,
    'oxford-classic': `<div style="display:flex;flex-direction:column;height:100%;"><div style="background:#f3f4f5;padding:7px 9px;"><div style="width:58%;height:6px;background:#1e332e;"></div></div></div>`
  };
  return map[id] || `<div style="padding:6px 10px;display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="width:18px;height:18px;border-radius:50%;background:#94a3b8;"></div><div style="width:36%;height:5px;background:#d97706;"></div></div>`;
}

function renderTemplatesModal() {
  const body = document.getElementById('tpl-modal-body'), titleEl = document.getElementById('ui-tpl-modal-title'); if (!body) return;
  const f = I18N[cvData.uiLang].form, isFa = cvData.uiLang === 'fa';
  if (titleEl) titleEl.textContent = `${f.tplModalTitle} (${fmt(TEMPLATES.length)})`;
  const filtered = TEMPLATES.filter(t => {
    if (filterPhoto === 'with' && !t.hasPhoto) return false;
    if (filterPhoto === 'without' && t.hasPhoto) return false;
    if (filterPages === 'single' && t.pageType !== 'single' && t.pageType !== 'both') return false;
    if (filterPages === 'multi' && t.pageType !== 'multi' && t.pageType !== 'both') return false;
    return true;
  });
  body.innerHTML = `<div class="card-box" style="flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;"><div class="flex-row" style="gap:14px;"><div class="filter-row"><span class="filter-label">${f.filterPhoto}</span><button type="button" class="filter-pill ${filterPhoto === 'all' ? 'active' : ''}" onclick="filterPhoto='all';renderTemplatesModal()">${f.all}</button><button type="button" class="filter-pill ${filterPhoto === 'with' ? 'active' : ''}" onclick="filterPhoto='with';renderTemplatesModal()">${f.withPhoto}</button><button type="button" class="filter-pill ${filterPhoto === 'without' ? 'active' : ''}" onclick="filterPhoto='without';renderTemplatesModal()">${f.noPhoto}</button></div><div class="filter-row"><span class="filter-label">${f.filterPages}</span><button type="button" class="filter-pill ${filterPages === 'all' ? 'active' : ''}" onclick="filterPages='all';renderTemplatesModal()">${f.all}</button><button type="button" class="filter-pill ${filterPages === 'single' ? 'active' : ''}" onclick="filterPages='single';renderTemplatesModal()">${f.singlePage}</button><button type="button" class="filter-pill ${filterPages === 'multi' ? 'active' : ''}" onclick="filterPages='multi';renderTemplatesModal()">${f.multiPage}</button></div></div><div class="flex-row" style="gap:8px;"><span class="field-label">${f.pageModeLabel}</span><div class="align-btns"><button type="button" class="align-btn ${getCurrentPageMode() === 'single' ? 'active' : ''}" onclick="setTemplatePageMode('single')">${f.singlePage}</button><button type="button" class="align-btn ${getCurrentPageMode() !== 'single' ? 'active' : ''}" onclick="setTemplatePageMode('multi')">${f.multiPage}</button></div></div></div><div class="tpl-modal-grid">${filtered.map(t => `<div class="tpl-card ${cvData.templateId === t.id ? 'selected' : ''}" onclick="selectTemplate('${t.id}')"><div class="tpl-thumb">${buildTemplateThumb(t.id)}</div><div class="flex-between"><span class="tpl-name">${isFa ? t.nameFa : t.nameEn}</span>${cvData.templateId === t.id ? `<span class="tpl-badge" style="background:#2589d0;color:#fff;">${f.selected}</span>` : ''}</div><div class="tpl-desc">${isFa ? t.descFa : t.descEn}</div><div class="tpl-badges"><span class="tpl-badge">${t.hasPhoto ? f.withPhoto : f.noPhoto}</span><span class="tpl-badge">${t.pageType === 'both' ? (f.singlePage + ' / ' + f.multiPage) : (t.pageType === 'single' ? f.singlePage : f.multiPage)}</span></div></div>`).join('')}</div>`;
}

function renderEditorForm() {
  const body = document.getElementById('editor-body'), f = I18N[cvData.uiLang].form;
  if (activeTab === 'basic') {
    const p = cvData.personal;
    body.innerHTML = renderStyleBar('header', false) + `<div class="card-box"><div class="flex-between"><strong style="font-size:12px;">${f.photoBox}</strong><div class="flex-row"><button type="button" class="btn-sm blue" onclick="document.getElementById('avatar-file-input').click()">${f.uploadPhoto}</button>${p.photo ? `<button type="button" class="btn-sm danger" onclick="removePhoto()">${f.removePhoto}</button>` : ''}</div></div><div class="form-grid-2"><div class="field-group"><span class="field-label">${f.photoSize} (${p.photoSize}px)</span><input type="range" min="72" max="150" value="${p.photoSize}" oninput="updatePersonal('photoSize',+this.value)" /></div><div class="field-group"><span class="field-label">${f.photoZoom} (${Math.round(p.photoZoom * 100)}%)</span><input type="range" min="1" max="2.2" step="0.05" value="${p.photoZoom}" oninput="updatePersonal('photoZoom',+this.value)" /></div><div class="field-group"><span class="field-label">${f.photoX} (${p.photoX}%)</span><input type="range" min="0" max="100" value="${p.photoX}" oninput="updatePersonal('photoX',+this.value)" /></div><div class="field-group"><span class="field-label">${f.photoY} (${p.photoY}%)</span><input type="range" min="0" max="100" value="${p.photoY}" oninput="updatePersonal('photoY',+this.value)" /></div></div></div><div class="card-box"><div class="field-group"><label class="field-label">${f.fullName}</label><input class="form-input" value="${esc(p.fullName)}" oninput="updatePersonal('fullName',this.value)" /></div><div class="field-group"><label class="field-label">${f.jobTitle}</label><input class="form-input" value="${esc(p.jobTitle)}" oninput="updatePersonal('jobTitle',this.value)" /></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.email}</label><input class="form-input" dir="ltr" value="${esc(p.email)}" oninput="updatePersonal('email',this.value)" /></div><div class="field-group"><label class="field-label">${f.phone}</label><input class="form-input" dir="ltr" value="${esc(p.phone)}" oninput="updatePersonal('phone',this.value)" /></div></div><div class="field-group"><label class="field-label">${f.address}</label><input class="form-input" value="${esc(p.address)}" oninput="updatePersonal('address',this.value)" /></div><div class="field-group"><label class="field-label">${f.website}</label><input class="form-input" dir="ltr" value="${esc(p.website)}" oninput="updatePersonal('website',this.value)" /></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.birthDate}</label><input class="form-input" value="${esc(p.birthDate)}" oninput="updatePersonal('birthDate',this.value)" /></div><div class="field-group"><label class="field-label">${f.maritalStatus}</label><input class="form-input" value="${esc(p.maritalStatus)}" oninput="updatePersonal('maritalStatus',this.value)" /></div></div></div>`;
    return;
  }
  if (activeTab === 'summary') { body.innerHTML = renderStyleBar('summary', true) + `<div class="card-box"><label class="field-label">${f.summaryText}</label><textarea class="form-textarea" style="min-height:150px;" oninput="cvData.summary=this.value;saveData();renderCV()">${esc(cvData.summary)}</textarea></div>`; return; }
  if (activeTab === 'education') { body.innerHTML = renderStyleBar('education', true) + `<button type="button" class="btn-sm blue" onclick="addEdu()">${f.addEdu}</button>` + cvData.education.map((ed, i) => `<div class="card-box"><div class="card-header"><strong style="font-size:12px;">#${i + 1} ${esc(ed.degree || f.degree)}</strong><button type="button" class="btn-sm danger" onclick="removeEdu(${i})">${f.remove}</button></div><div class="field-group"><label class="field-label">${f.degree}</label><input class="form-input" value="${esc(ed.degree)}" oninput="updateEdu(${i},'degree',this.value)" /></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.orientation}</label><input class="form-input" value="${esc(ed.orientation)}" oninput="updateEdu(${i},'orientation',this.value)" /></div><div class="field-group"><label class="field-label">${f.gpa}</label><input class="form-input" value="${esc(ed.gpa)}" oninput="updateEdu(${i},'gpa',this.value)" /></div></div><div class="field-group"><label class="field-label">${f.university}</label><input class="form-input" value="${esc(ed.university)}" oninput="updateEdu(${i},'university',this.value)" /></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.location}</label><input class="form-input" value="${esc(ed.location)}" oninput="updateEdu(${i},'location',this.value)" /></div><div class="field-group"><label class="field-label">${f.period}</label><input class="form-input" value="${esc(ed.period)}" oninput="updateEdu(${i},'period',this.value)" /></div></div></div>`).join(''); return; }
  if (activeTab === 'experience') { body.innerHTML = renderStyleBar('experience', true) + `<button type="button" class="btn-sm blue" onclick="addExp()">${f.addExp}</button>` + cvData.experience.map((ex, i) => `<div class="card-box"><div class="card-header"><strong style="font-size:12px;">#${i + 1} ${esc(ex.company || ex.title)}</strong><div class="flex-row"><button type="button" class="btn-sm" onclick="moveExp(${i},-1)" ${i === 0 ? 'disabled' : ''}>▲</button><button type="button" class="btn-sm" onclick="moveExp(${i},1)" ${i === cvData.experience.length - 1 ? 'disabled' : ''}>▼</button><button type="button" class="btn-sm danger" onclick="removeExp(${i})">${f.remove}</button></div></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.jobTitle}</label><input class="form-input" value="${esc(ex.title)}" oninput="updateExp(${i},'title',this.value)" /></div><div class="field-group"><label class="field-label">${f.company}</label><input class="form-input" value="${esc(ex.company)}" oninput="updateExp(${i},'company',this.value)" /></div></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.location}</label><input class="form-input" value="${esc(ex.location)}" oninput="updateExp(${i},'location',this.value)" /></div><div class="field-group"><label class="field-label">${f.period}</label><input class="form-input" value="${esc(ex.period)}" oninput="updateExp(${i},'period',this.value)" /></div></div><div class="field-group"><label class="field-label">${f.descHint}</label><textarea class="form-textarea" oninput="updateExp(${i},'description',this.value)">${esc(ex.description)}</textarea></div></div>`).join(''); return; }
  if (activeTab === 'skillsLang') {
    const h = I18N[cvData.uiLang].headings;
    body.innerHTML = renderStyleBar('skills', true) + `<div class="card-box"><strong style="font-size:12px;">${f.skillsTitle}</strong><form onsubmit="addSkill(event)" style="display:flex;gap:6px;"><input id="new-skill-in" class="form-input" placeholder="${f.addSkillPh}" /><button type="submit" class="btn-sm blue" style="flex-shrink:0;">${f.addBtn}</button></form><div class="flex-row" style="margin-top:4px;">${cvData.skills.map((sk, i) => `<span class="skill-chip-edit"><span>${esc(sk)}</span><button type="button" onclick="removeSkill(${i})">×</button></span>`).join('')}</div></div><div class="card-box"><strong style="font-size:12px;">${f.hobbiesTitle}</strong><form onsubmit="addHobby(event)" style="display:flex;gap:6px;"><input id="new-hobby-in" class="form-input" placeholder="${f.addHobbyPh}" /><button type="submit" class="btn-sm blue" style="flex-shrink:0;">${f.addBtn}</button></form><div class="flex-row" style="margin-top:4px;">${(cvData.hobbies || []).map((hb, i) => `<span class="skill-chip-edit"><span>${esc(hb)}</span><button type="button" onclick="removeHobby(${i})">×</button></span>`).join('')}</div></div>` + renderStyleBar('languages', true) + `<button type="button" class="btn-sm blue" onclick="addLang()">${f.addLang}</button>` + cvData.languages.map((l, i) => `<div class="card-box"><div class="card-header"><strong style="font-size:12px;">${esc(l.name || f.langName)}</strong><button type="button" class="btn-sm danger" onclick="removeLang(${i})">${f.remove}</button></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.langName}</label><input class="form-input" value="${esc(l.name)}" oninput="updateLang(${i},'name',this.value)" /></div><div class="field-group"><label class="field-label">${f.levelText}</label><input class="form-input" value="${esc(l.levelText || '')}" oninput="updateLang(${i},'levelText',this.value)" /></div></div><div class="form-grid-2">${['reading', 'writing', 'speaking', 'listening'].map(k => `<div class="field-group"><span class="field-label">${h[k]} (${l[k] || 3}/5)</span><input type="range" min="1" max="5" value="${l[k] || 3}" oninput="updateLang(${i},'${k}',+this.value)" /></div>`).join('')}</div></div>`).join('');
    return;
  }
  if (activeTab === 'references') { body.innerHTML = renderStyleBar('references', true) + `<button type="button" class="btn-sm blue" onclick="addRef()">${f.addRef}</button>` + cvData.references.map((r, i) => `<div class="card-box"><div class="card-header"><strong style="font-size:12px;">#${i + 1} ${esc(r.name || f.refName)}</strong><button type="button" class="btn-sm danger" onclick="removeRef(${i})">${f.remove}</button></div><div class="field-group"><label class="field-label">${f.refName}</label><input class="form-input" value="${esc(r.name)}" oninput="updateRef(${i},'name',this.value)" /></div><div class="field-group"><label class="field-label">${f.refRole}</label><input class="form-input" value="${esc(r.role)}" oninput="updateRef(${i},'role',this.value)" /></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.email}</label><input class="form-input" dir="ltr" value="${esc(r.email)}" oninput="updateRef(${i},'email',this.value)" /></div><div class="field-group"><label class="field-label">${f.phone}</label><input class="form-input" dir="ltr" value="${esc(r.phone)}" oninput="updateRef(${i},'phone',this.value)" /></div></div></div>`).join(''); return; }
  if (activeTab === 'socials') {
    const iconPos = (cvData.sectionStyles.socials && cvData.sectionStyles.socials.iconPos) || 'right';
    body.innerHTML = renderStyleBar('socials', true) + `<div class="card-box"><div class="flex-between"><span class="field-label">${f.iconPosition}</span><div class="align-btns"><button type="button" class="align-btn ${iconPos === 'right' ? 'active' : ''}" onclick="updateSecStyle('socials','iconPos','right')">${f.iconRight}</button><button type="button" class="align-btn ${iconPos === 'left' ? 'active' : ''}" onclick="updateSecStyle('socials','iconPos','left')">${f.iconLeft}</button></div></div></div><div class="card-box"><span class="field-label">${f.socialsQuickAdd}</span><div class="flex-row">${SOCIAL_PLATFORMS.map(sp => `<button type="button" class="btn-sm" onclick="addSocial('${sp.id}')">+ ${sp.label}</button>`).join('')}</div></div>` + cvData.socials.map((s, i) => `<div class="card-box"><div class="card-header"><strong style="font-size:12px;">#${i + 1} ${esc(s.label || s.platform)}</strong><div class="flex-row"><button type="button" class="btn-sm" onclick="moveSocial(${i},-1)" ${i === 0 ? 'disabled' : ''}>▲</button><button type="button" class="btn-sm" onclick="moveSocial(${i},1)" ${i === cvData.socials.length - 1 ? 'disabled' : ''}>▼</button><button type="button" class="btn-sm danger" onclick="removeSocial(${i})">${f.remove}</button></div></div><div class="form-grid-2"><div class="field-group"><label class="field-label">${f.socialPlatform}</label><select class="form-select" onchange="updateSocial(${i},'platform',this.value)">${SOCIAL_PLATFORMS.map(sp => `<option value="${sp.id}" ${s.platform === sp.id ? 'selected' : ''}>${sp.label}</option>`).join('')}</select></div><div class="field-group"><label class="field-label">${f.socialLabel}</label><input class="form-input" value="${esc(s.label || '')}" oninput="updateSocial(${i},'label',this.value)" /></div></div><div class="field-group"><label class="field-label">${f.socialHandle}</label><input class="form-input" dir="ltr" value="${esc(s.handle || '')}" oninput="updateSocial(${i},'handle',this.value)" /></div><label class="check-row"><input type="checkbox" ${s.showLabel ? 'checked' : ''} onchange="updateSocial(${i},'showLabel',this.checked)" /><span>${f.showLabel}</span></label></div>`).join('');
  }
}

function updateSecStyle(secKey, prop, val) { if (!cvData.sectionStyles[secKey]) cvData.sectionStyles[secKey] = { ...DEFAULT_SECTION_STYLES[secKey] }; cvData.sectionStyles[secKey][prop] = val; saveData(); if (prop !== 'fontSize') renderEditorForm(); renderCV(); }
function updatePersonal(key, val) { cvData.personal[key] = val; saveData(); if (['photoSize', 'photoZoom', 'photoX', 'photoY'].includes(key)) renderEditorForm(); renderCV(); }
function handlePhotoUpload(e) { const file = e.target.files && e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { cvData.personal.photo = reader.result; saveData(); renderEditorForm(); renderCV(); }; reader.readAsDataURL(file); e.target.value = ''; }
function removePhoto() { cvData.personal.photo = ''; saveData(); renderEditorForm(); renderCV(); }
function addEdu() { cvData.education.push({ id: 'edu-' + Date.now(), degree: '', orientation: '', university: '', location: '', period: '', gpa: '' }); saveData(); renderEditorForm(); renderCV(); }
function updateEdu(i, k, v) { cvData.education[i][k] = v; saveData(); renderCV(); }
function removeEdu(i) { cvData.education.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function addExp() { cvData.experience.push({ id: 'exp-' + Date.now(), title: '', company: '', location: '', period: '', description: '' }); saveData(); renderEditorForm(); renderCV(); }
function updateExp(i, k, v) { cvData.experience[i][k] = v; saveData(); renderCV(); }
function removeExp(i) { cvData.experience.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function moveExp(i, dir) { const j = i + dir; if (j < 0 || j >= cvData.experience.length) return; [cvData.experience[i], cvData.experience[j]] = [cvData.experience[j], cvData.experience[i]]; saveData(); renderEditorForm(); renderCV(); }
function addSkill(e) { e.preventDefault(); const inp = document.getElementById('new-skill-in'); const v = inp.value.trim(); if (!v) return; cvData.skills.push(v); inp.value = ''; saveData(); renderEditorForm(); renderCV(); }
function removeSkill(i) { cvData.skills.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function setSkillLevel(name, lvl) { if (!cvData.skillLevels) cvData.skillLevels = {}; cvData.skillLevels[name] = lvl; saveData(); renderCV(); }
function setCoventryLevel(key, lvl) { if (!cvData.coventryLevels) cvData.coventryLevels = {}; cvData.coventryLevels[key] = lvl; saveData(); renderCV(); }
function addHobby(e) { e.preventDefault(); const inp = document.getElementById('new-hobby-in'); const v = inp.value.trim(); if (!v) return; if (!Array.isArray(cvData.hobbies)) cvData.hobbies = []; cvData.hobbies.push(v); inp.value = ''; saveData(); renderEditorForm(); renderCV(); }
function removeHobby(i) { cvData.hobbies.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function addLang() { cvData.languages.push({ id: 'lang-' + Date.now(), name: '', levelText: '', reading: 3, writing: 3, speaking: 3, listening: 3 }); saveData(); renderEditorForm(); renderCV(); }
function updateLang(i, k, v) { cvData.languages[i][k] = v; saveData(); renderCV(); }
function setLangDot(i, k, v) { cvData.languages[i][k] = v; saveData(); if (activeTab === 'skillsLang') renderEditorForm(); renderCV(); }
function removeLang(i) { cvData.languages.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function addRef() { cvData.references.push({ id: 'ref-' + Date.now(), name: '', role: '', email: '', phone: '' }); saveData(); renderEditorForm(); renderCV(); }
function updateRef(i, k, v) { cvData.references[i][k] = v; saveData(); renderCV(); }
function removeRef(i) { cvData.references.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function addSocial(platform) { const sp = SOCIAL_PLATFORMS.find(p => p.id === platform); cvData.socials.push({ id: 'soc-' + Date.now(), platform, handle: '', label: sp ? sp.label : '', showLabel: false }); saveData(); renderEditorForm(); renderCV(); }
function updateSocial(i, k, v) { cvData.socials[i][k] = v; saveData(); renderCV(); }
function removeSocial(i) { cvData.socials.splice(i, 1); saveData(); renderEditorForm(); renderCV(); }
function moveSocial(i, dir) { const j = i + dir; if (j < 0 || j >= cvData.socials.length) return; [cvData.socials[i], cvData.socials[j]] = [cvData.socials[j], cvData.socials[i]]; saveData(); renderEditorForm(); renderCV(); }

function measureHeight(html, widthPx) { const box = document.getElementById('measure-sandbox'); box.style.width = widthPx + 'px'; box.innerHTML = html; return box.offsetHeight; }
function getPageInnerMetrics() {
  const box = document.getElementById('measure-sandbox'); box.style.width = 'var(--page-w)';
  box.innerHTML = `<div class="cv-page"><div class="cv-page-inner" id="m-inner"></div></div>`;
  const pageEl = box.firstElementChild, innerEl = document.getElementById('m-inner'), cs = getComputedStyle(innerEl);
  return { pageW: pageEl.offsetWidth, pageH: pageEl.offsetHeight, innerW: pageEl.offsetWidth - (parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)), innerH: pageEl.offsetHeight - (parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)) - 4 };
}
function paginateBlocks(blocks) {
  const m = getPageInnerMetrics(), pages = [[]]; let usedH = 0;
  const startNewPage = () => { if (pages[pages.length - 1].length > 0) { pages.push([]); usedH = 0; } };
  for (const blk of blocks) {
    if (blk.breakBefore && pages[pages.length - 1].length > 0) startNewPage();
    const headerH = blk.headerHtml ? measureHeight(blk.headerHtml, m.innerW) : 0;
    const rowHeights = blk.rows.map(r => measureHeight(r, m.innerW));
    const totalBlkH = headerH + rowHeights.reduce((a, b) => a + b, 0);
    if (blk.keepTogether && totalBlkH <= m.innerH) {
      if (usedH + totalBlkH > m.innerH && pages[pages.length - 1].length > 0) startNewPage();
      if (blk.headerHtml) pages[pages.length - 1].push(blk.headerHtml);
      blk.rows.forEach(r => pages[pages.length - 1].push(r));
      usedH += totalBlkH; continue;
    }
    const firstRowH = rowHeights[0] || 0;
    if (blk.headerHtml) { if (usedH + headerH + firstRowH > m.innerH && pages[pages.length - 1].length > 0) startNewPage(); pages[pages.length - 1].push(blk.headerHtml); usedH += headerH; }
    blk.rows.forEach((r, idx) => { const rh = rowHeights[idx]; if (usedH + rh > m.innerH && pages[pages.length - 1].length > 0) startNewPage(); pages[pages.length - 1].push(r); usedH += rh; });
  }
  return pages.map(items => `<div class="cv-page-inner">${items.join('')}</div>`);
}
function renderBlockTemplate(blocks) {
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="cv-page-inner single-fit-target">${blocks.map(blk => (blk.headerHtml || '') + blk.rows.join('')).join('')}</div>`], true); return; }
  renderPagesToDOM(paginateBlocks(blocks), false);
}
function paginateColumnQueue(queue, colW, firstAvailH, otherAvailH) {
  const colPages = [[]]; let used = 0, maxH = firstAvailH;
  queue.forEach((item, idx) => {
    const ih = measureHeight(item.html, colW), nextH = (item.isHeader && queue[idx + 1]) ? measureHeight(queue[idx + 1].html, colW) : 0;
    if (used + ih + nextH > maxH && colPages[colPages.length - 1].length > 0) { colPages.push([]); used = 0; maxH = otherAvailH; }
    colPages[colPages.length - 1].push(item.html); used += ih;
  });
  return colPages;
}
function renderPagesToDOM(pageInnerHtmlList, isSinglePageTemplate = false) {
  const wrapper = document.getElementById('pages-wrapper'), d = I18N[cvData.uiLang].form, sizeTag = cvData.pageSize === 'letter' ? 'Letter' : 'A4', total = pageInnerHtmlList.length;
  wrapper.innerHTML = pageInnerHtmlList.map((innerHtml, idx) => `<div class="page-shell"><div class="page-label no-print">${fmt(d.pageOf.replace('{n}', idx + 1).replace('{t}', total)) + ' • ' + sizeTag}</div><div class="cv-page" data-page-index="${idx}">${innerHtml}</div></div>`).join('');
  const banner = document.getElementById('overflow-banner');
  if (isSinglePageTemplate) {
    const pageEl = wrapper.querySelector('.cv-page'), fitTarget = pageEl && pageEl.querySelector('.single-fit-target');
    if (pageEl && fitTarget) {
      fitTarget.style.transform = ''; fitTarget.style.width = '100%'; fitTarget.style.height = '100%';
      const contentH = fitTarget.scrollHeight, availH = pageEl.clientHeight;
      if (contentH > availH + 2) {
        banner.classList.add('show'); document.getElementById('overflow-msg').textContent = d.overflowWarn;
        document.getElementById('btn-autofit-toggle').textContent = cvData.autoFitSingle ? d.autoFitOn : d.autoFitOff;
        const swBtn = document.getElementById('btn-switch-multi'); swBtn.style.display = 'inline-flex'; swBtn.textContent = d.switchMulti;
        if (cvData.autoFitSingle) { const ratio = Math.max(0.68, availH / contentH); fitTarget.style.transformOrigin = cvData.uiLang === 'fa' ? 'top right' : 'top left'; fitTarget.style.transform = `scale(${ratio})`; fitTarget.style.width = (100 / ratio) + '%'; fitTarget.style.height = (100 / ratio) + '%'; }
      } else banner.classList.remove('show');
    }
  } else banner.classList.remove('show');
}

/* رندر قالب‌ها (۱ تا ۱۲) */
function renderClassicBlue() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, blocks = [];
  const secT = (title, f) => `<div class="classic-sec-title" style="font-family:${f};"><span class="classic-sec-line"></span><span class="classic-sec-text">${title}</span><span class="classic-sec-line"></span></div>`;
  const stH = getSecStyle('header'), alignItems = stH.align === 'center' ? 'center' : (stH.align === 'left' ? (cvData.uiLang === 'fa' ? 'flex-end' : 'flex-start') : (cvData.uiLang === 'fa' ? 'flex-start' : 'flex-end'));
  const r1 = [p.email ? `<span><strong>${h.email}:</strong> <span class="ltr-token">${fmt(p.email, true)}</span></span>` : '', p.birthDate ? `<span><strong>${h.birthDate}:</strong> ${fmt(p.birthDate)}</span>` : ''].filter(Boolean).join('<span style="opacity:0.4;margin:0 8px;">|</span>');
  const r2 = [p.phone ? `<span><strong>${h.phone}:</strong> <span class="ltr-token">${fmt(p.phone)}</span></span>` : '', p.maritalStatus ? `<span><strong>${h.maritalStatus}:</strong> ${fmt(p.maritalStatus)}</span>` : ''].filter(Boolean).join('<span style="opacity:0.4;margin:0 8px;">|</span>');
  blocks.push({ keepTogether: true, breakBefore: false, headerHtml: '', rows: [`<div class="classic-header-box" style="${stH.css} align-items:${alignItems};">${renderAvatarHtml(p.photoSize, '3px solid #ffffff')}<div style="font-size:${stH.fontSize + 9}px;font-weight:800;color:var(--accent);margin-top:4px;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-size:${stH.fontSize + 1.5}px;color:#64748b;font-weight:500;">${fmt(p.jobTitle)}</div>` : ''}<div style="display:flex;flex-direction:column;align-items:${alignItems};gap:4px;margin-top:6px;font-size:${Math.max(9.5, stH.fontSize - 0.5)}px;color:#334155;">${r1 ? `<div>${r1}</div>` : ''}${r2 ? `<div>${r2}</div>` : ''}${p.address ? `<div><strong>${h.address}:</strong> ${fmt(p.address)}</div>` : ''}${p.website ? `<div><strong>${h.website}:</strong> <span class="ltr-token">${fmt(p.website, true)}</span></div>` : ''}</div></div>`] });
  if (cvData.summary.trim()) { const st = getSecStyle('summary'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.summary, st.fontFamily), rows: [`<div style="${st.css} line-height:var(--body-lh);color:#334155;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div>`] }); }
  if (cvData.education.length) { const st = getSecStyle('education'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.education, st.fontFamily), rows: cvData.education.map(ed => `<div style="${st.css} margin-bottom:var(--row-gap);line-height:1.7;"><div style="font-weight:700;color:#0f172a;font-size:${st.fontSize + 1}px;">${fmt(ed.degree)}</div>${ed.orientation ? `<div style="color:#334155;">${h.orientation}: ${fmt(ed.orientation)}</div>` : ''}${ed.university ? `<div style="color:#334155;">${h.university}: ${fmt(ed.university)}</div>` : ''}${ed.location ? `<div style="color:#475569;">${fmt(ed.location)}</div>` : ''}${ed.period ? `<div style="color:#64748b;font-size:${st.fontSize - 1}px;">${fmt(ed.period)}</div>` : ''}${ed.gpa ? `<div style="color:#64748b;font-size:${st.fontSize - 1}px;">${h.gpa}: ${fmt(ed.gpa)}</div>` : ''}</div>`) }); }
  if (cvData.experience.length) { const st = getSecStyle('experience'), pairRows = []; for (let i = 0; i < cvData.experience.length; i += 2) { pairRows.push(`<div class="classic-exp-grid" style="${st.css}">${cvData.experience.slice(i, i + 2).map(ex => `<div style="line-height:1.65;"><div style="font-weight:700;color:#0f172a;font-size:${st.fontSize + 0.5}px;">${fmt(ex.title)}</div>${ex.company ? `<div style="color:#334155;font-weight:500;">${fmt(ex.company)}</div>` : ''}${ex.location ? `<div style="color:#475569;">${fmt(ex.location)}</div>` : ''}${ex.period ? `<div style="color:#64748b;font-size:${st.fontSize - 1}px;margin-bottom:4px;">${fmt(ex.period)}</div>` : ''}${ex.description ? `<div style="font-weight:700;font-size:${st.fontSize - 0.5}px;color:#1e293b;margin-top:4px;">${h.duties}</div><div style="color:#475569;line-height:var(--body-lh);">${fmt(ex.description).replace(/\n/g, '<br/>')}</div>` : ''}</div>`).join('')}</div>`); } blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.experience, st.fontFamily), rows: pairRows }); }
  if (cvData.skills.length) { const st = getSecStyle('skills'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.skills, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:7px;justify-content:${st.flexJustify};font-family:${st.fontFamily};font-size:${st.fontSize}px;">${cvData.skills.map(sk => `<span class="classic-skill-chip">${fmt(sk)}</span>`).join('')}</div>`] }); }
  if (cvData.languages.length) { const st = getSecStyle('languages'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.languages, st.fontFamily), rows: cvData.languages.map((l, idx) => `<div style="${st.css} margin-bottom:var(--row-gap);"><div style="font-weight:700;color:#0f172a;margin-bottom:6px;">${fmt(l.name)}</div><div style="display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:${st.flexJustify};align-items:center;">${['reading', 'writing', 'speaking', 'listening'].map(k => `<div style="display:inline-flex;align-items:center;gap:6px;"><span class="classic-skill-chip" style="font-size:${Math.max(9.5, st.fontSize - 1)}px;padding:3px 8px;">${h[k]}</span><span class="lang-dots">${[1,2,3,4,5].map(n => `<span class="lang-dot ${(l[k] || 0) >= n ? 'filled' : ''}" onclick="setLangDot(${idx},'${k}',${n})"></span>`).join('')}</span></div>`).join('')}</div></div>`) }); }
  if (cvData.references.length) { const st = getSecStyle('references'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.references, st.fontFamily), rows: cvData.references.map(r => `<div style="${st.css} margin-bottom:var(--row-gap);line-height:1.65;"><div style="font-weight:700;color:#0f172a;">${fmt(r.name)}</div>${r.role ? `<div style="color:#334155;">${fmt(r.role)}</div>` : ''}${r.email ? `<div style="color:#475569;"><span class="ltr-token">${fmt(r.email, true)}</span></div>` : ''}${r.phone ? `<div style="color:#475569;"><span class="ltr-token">${fmt(r.phone)}</span></div>` : ''}</div>`) }); }
  if (cvData.socials.filter(s => s.handle).length) { const st = getSecStyle('socials'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secT(h.socials, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:${st.flexJustify};font-family:${st.fontFamily};font-size:${st.fontSize}px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#334155', iconColor: '#3e4756', iconSize: 15 })).join('')}</div>`] }); }
  renderBlockTemplate(blocks);
}
function renderModernNavy() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, stH = getSecStyle('header'), stSum = getSecStyle('summary'), stEdu = getSecStyle('education'), stExp = getSecStyle('experience'), stSk = getSecStyle('skills'), stLang = getSecStyle('languages'), stRef = getSecStyle('references'), stSoc = getSecStyle('socials');
  const contactItems = [p.phone ? { icon: 'phone', text: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.email ? { icon: 'email', text: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null, p.address ? { icon: 'address', text: fmt(p.address) } : null, p.website ? { icon: 'website', text: `<span class="ltr-token">${fmt(p.website, true)}</span>` } : null].filter(Boolean);
  const sideQueue = [{ html: `<div style="display:flex;justify-content:center;margin-bottom:4px;">${renderAvatarHtml(p.photoSize, '4px solid #ffffff')}</div>` }, { html: `<div><div class="navy-side-title">${h.contact}</div><div style="display:flex;flex-direction:column;gap:6px;font-size:${Math.max(9.5, stH.fontSize - 1)}px;">${contactItems.map(ci => `<div style="display:flex;align-items:flex-start;gap:7px;"><span style="margin-top:2px;">${getIconSvg(ci.icon, 12, '#ffffff')}</span><span>${ci.text}</span></div>`).join('')}</div></div>` }];
  if (cvData.education.length) { sideQueue.push({ html: `<div class="navy-side-title" style="margin-bottom:0;">${h.education}</div>`, isHeader: true }); cvData.education.forEach(ed => sideQueue.push({ html: `<div style="line-height:1.5;font-size:${Math.max(9.5, stEdu.fontSize - 0.5)}px;">${ed.period ? `<div style="font-weight:700;color:#cbd5e1;">${fmt(ed.period)}</div>` : ''}<div style="font-weight:700;color:#fff;">${fmt(ed.university || ed.degree)}</div>${ed.university && ed.degree ? `<div>• ${fmt(ed.degree)}</div>` : ''}</div>` })); }
  if (cvData.skills.length) sideQueue.push({ html: `<div><div class="navy-side-title">${h.skills}</div><ul style="padding-inline-start:16px;font-size:${Math.max(9.5, stSk.fontSize - 0.5)}px;line-height:1.55;">${cvData.skills.map(sk => `<li>${fmt(sk)}</li>`).join('')}</ul></div>` });
  if (cvData.languages.length) sideQueue.push({ html: `<div><div class="navy-side-title">${h.languages}</div><ul style="padding-inline-start:16px;font-size:${Math.max(9.5, stLang.fontSize - 0.5)}px;line-height:1.55;">${cvData.languages.map(l => `<li>${fmt(l.name)}</li>`).join('')}</ul></div>` });
  if (cvData.socials.filter(s => s.handle).length) sideQueue.push({ html: `<div><div class="navy-side-title">${h.socials}</div><div style="display:flex;flex-direction:column;gap:6px;font-size:${Math.max(9.5, stSoc.fontSize - 1)}px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#f8fafc', iconColor: '#ffffff', iconSize: 12 })).join('')}</div></div>` });
  const mainQueue = [{ html: `<div style="padding-bottom:6px;"><div style="font-family:${stH.fontFamily};font-size:${stH.fontSize + 13}px;font-weight:800;color:var(--accent);">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-size:${stH.fontSize + 2}px;color:#475569;margin-top:3px;">${fmt(p.jobTitle)}</div>` : ''}<div style="width:42px;height:3px;background:var(--accent);margin-top:8px;"></div></div>` }];
  if (cvData.summary.trim()) mainQueue.push({ html: `<div><div class="navy-main-title">${h.summary}</div><div style="${stSum.css} line-height:var(--body-lh);color:#334155;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div></div>` });
  if (cvData.experience.length) { mainQueue.push({ html: `<div class="navy-main-title" style="margin-bottom:2px;">${h.experience}</div>`, isHeader: true }); cvData.experience.forEach(ex => { const bullets = splitBullets(ex.description); mainQueue.push({ html: `<div class="navy-timeline" style="${stExp.css}"><div class="navy-tl-item"><span class="navy-tl-dot"></span><div class="flex-between"><strong style="color:#0f172a;">${fmt(ex.company || ex.title)}</strong>${ex.period ? `<span style="color:#64748b;">${fmt(ex.period)}</span>` : ''}</div>${ex.company && ex.title ? `<div style="color:#475569;font-weight:600;margin-bottom:3px;">${fmt(ex.title)}</div>` : ''}${bullets.length ? `<ul style="padding-inline-start:16px;color:#334155;line-height:var(--body-lh);">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div></div>` }); }); }
  if (cvData.references.length) mainQueue.push({ html: `<div><div class="navy-main-title">${h.references}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;${stRef.css}">${cvData.references.map(r => `<div><div style="font-weight:700;">${fmt(r.name)}</div>${r.role ? `<div style="color:#475569;">${fmt(r.role)}</div>` : ''}${r.phone ? `<div style="color:#64748b;"><span class="ltr-token">${fmt(r.phone)}</span></div>` : ''}</div>`).join('')}</div></div>` });
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="navy-layout single-fit-target"><aside class="navy-sidebar" style="font-family:${stH.fontFamily};">${sideQueue.map(x => x.html).join('')}</aside><main class="navy-main">${mainQueue.map(x => x.html).join('')}</main></div>`], true); return; }
  const m = getPageInnerMetrics(), sideCols = paginateColumnQueue(sideQueue, Math.floor(m.pageW * 0.34) - 30, m.pageH - 42, m.pageH - 42), mainCols = paginateColumnQueue(mainQueue, Math.floor(m.pageW * 0.66) - 44, m.pageH - 42, m.pageH - 42), pages = [];
  for (let i = 0; i < Math.max(sideCols.length, mainCols.length); i++) pages.push(`<div class="navy-layout"><aside class="navy-sidebar" style="font-family:${stH.fontFamily};">${(sideCols[i] || []).join('')}</aside><main class="navy-main">${(mainCols[i] || []).join('')}</main></div>`);
  renderPagesToDOM(pages, false);
}
function renderCharcoalMinimal() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, stH = getSecStyle('header'), stSum = getSecStyle('summary'), stExp = getSecStyle('experience'), stEdu = getSecStyle('education'), stSk = getSecStyle('skills'), stLang = getSecStyle('languages'), stSoc = getSecStyle('socials');
  const contactItems = [p.phone ? { icon: 'phone', text: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.email ? { icon: 'email', text: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null, p.address ? { icon: 'address', text: fmt(p.address) } : null].filter(Boolean);
  const sideQueue = [{ html: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">${renderAvatarHtml(p.photoSize, '3px solid #ffffff')}<div style="font-size:${stH.fontSize + 9}px;font-weight:700;color:#fff;text-align:center;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-size:${stH.fontSize}px;color:#cbd5e1;text-align:center;">${fmt(p.jobTitle)}</div>` : ''}</div>` }, { html: `<div><div class="charcoal-side-h">${h.contact}</div><div style="display:flex;flex-direction:column;gap:7px;">${contactItems.map(ci => `<div style="display:flex;align-items:center;gap:8px;"><span class="charcoal-icon-circle">${getIconSvg(ci.icon, 11, 'var(--accent)')}</span><span>${ci.text}</span></div>`).join('')}</div></div>` }];
  if (cvData.skills.length) sideQueue.push({ html: `<div><div class="charcoal-side-h">${h.skills}</div><ul style="padding-inline-start:16px;line-height:1.6;">${cvData.skills.map(sk => `<li>${fmt(sk)}</li>`).join('')}</ul></div>` });
  if (cvData.languages.length) sideQueue.push({ html: `<div><div class="charcoal-side-h">${h.languages}</div><ul style="padding-inline-start:16px;line-height:1.6;">${cvData.languages.map(l => `<li>${fmt(l.name)}</li>`).join('')}</ul></div>` });
  if (cvData.socials.filter(s => s.handle).length) sideQueue.push({ html: `<div><div class="charcoal-side-h">${h.socials}</div><div style="display:flex;flex-direction:column;gap:7px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#f1f5f9', iconBg: '#ffffff', iconColor: 'var(--accent)', iconSize: 11 })).join('')}</div></div>` });
  const mainQueue = [];
  if (cvData.summary.trim()) mainQueue.push({ html: `<div><div class="charcoal-main-h">${h.personalStatement}</div><div style="${stSum.css} line-height:var(--body-lh);color:#334155;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div></div>` });
  if (cvData.experience.length) { mainQueue.push({ html: `<div class="charcoal-main-h" style="margin-bottom:2px;">${h.experience}</div>`, isHeader: true }); cvData.experience.forEach(ex => { const bullets = splitBullets(ex.description); mainQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stExp.css}">${ex.period ? `<div style="color:#94a3b8;">${fmt(ex.period)}</div>` : ''}<div style="font-weight:700;">${fmt(ex.title)}</div>${ex.company ? `<div style="color:#475569;">${fmt(ex.company)}</div>` : ''}${bullets.length ? `<ul style="padding-inline-start:16px;line-height:var(--body-lh);">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>` }); }); }
  if (cvData.education.length) { mainQueue.push({ html: `<div class="charcoal-main-h" style="margin-bottom:2px;">${h.education}</div>`, isHeader: true }); cvData.education.forEach(ed => mainQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stEdu.css}"><div style="font-weight:700;">${fmt(ed.degree)}</div>${ed.university ? `<div style="color:#475569;">${fmt(ed.university)}</div>` : ''}</div>` })); }
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="charcoal-layout single-fit-target"><aside class="charcoal-sidebar" style="font-family:${stH.fontFamily};">${sideQueue.map(x => x.html).join('')}</aside><main class="charcoal-main">${mainQueue.map(x => x.html).join('')}</main></div>`], true); return; }
  const m = getPageInnerMetrics(), sideCols = paginateColumnQueue(sideQueue, Math.floor(m.pageW * 0.34) - 32, m.pageH - 44, m.pageH - 44), mainCols = paginateColumnQueue(mainQueue, Math.floor(m.pageW * 0.66) - 48, m.pageH - 44, m.pageH - 44), pages = [];
  for (let i = 0; i < Math.max(sideCols.length, mainCols.length); i++) pages.push(`<div class="charcoal-layout"><aside class="charcoal-sidebar" style="font-family:${stH.fontFamily};">${(sideCols[i] || []).join('')}</aside><main class="charcoal-main">${(mainCols[i] || []).join('')}</main></div>`);
  renderPagesToDOM(pages, false);
}
function renderTealCreative() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, stH = getSecStyle('header'), stSum = getSecStyle('summary'), stExp = getSecStyle('experience'), stEd = getSecStyle('education'), stSk = getSecStyle('skills'), stL = getSecStyle('languages'), stR = getSecStyle('references'), stS = getSecStyle('socials');
  const headerHtml = `<div class="teal-header" style="font-family:${stH.fontFamily};">${renderAvatarHtml(Math.min(104, p.photoSize || 96), '3px solid #c25e2a')}<div style="flex:1;min-width:0;"><div style="font-size:${stH.fontSize + 11}px;font-weight:800;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-size:${stH.fontSize + 1}px;color:#a7dbd2;margin-bottom:5px;">${fmt(p.jobTitle)}</div>` : ''}${cvData.summary.trim() ? `<div style="font-size:${Math.max(9.5, stSum.fontSize - 0.5)}px;line-height:1.55;opacity:0.93;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div>` : ''}</div></div>`;
  const contactBarItems = [p.email ? `<span style="display:inline-flex;align-items:center;gap:5px;">${getIconSvg('email', 12, '#c25e2a')}<span class="ltr-token">${fmt(p.email, true)}</span></span>` : '', p.phone ? `<span style="display:inline-flex;align-items:center;gap:5px;">${getIconSvg('phone', 12, '#c25e2a')}<span class="ltr-token">${fmt(p.phone)}</span></span>` : '', p.address ? `<span style="display:inline-flex;align-items:center;gap:5px;">${getIconSvg('address', 12, '#c25e2a')}<span>${fmt(p.address)}</span></span>` : ''].filter(Boolean);
  const contactBarHtml = contactBarItems.length ? `<div class="teal-contact-bar">${contactBarItems.join('')}</div>` : '';
  const validSocials = cvData.socials.filter(s => s.handle), footerHtml = validSocials.length ? `<footer class="teal-footer"><strong style="color:#c25e2a;font-size:11px;">${h.socials}</strong><div style="display:flex;flex-wrap:wrap;gap:8px 18px;">${validSocials.map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: '#c25e2a', iconSize: 13 })).join('')}</div></footer>` : '';
  const mainQueue = [];
  if (cvData.experience.length) { mainQueue.push({ html: `<div class="teal-sec-h">${h.experience}</div>`, isHeader: true }); cvData.experience.forEach(ex => { const bullets = splitBullets(ex.description); mainQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stExp.css}"><div style="font-weight:700;color:var(--accent);">${fmt(ex.title)}</div>${ex.company ? `<div style="font-weight:600;">${fmt(ex.company)}</div>` : ''}${ex.period ? `<div style="color:#64748b;font-size:${stExp.fontSize - 1}px;">${fmt(ex.period)}</div>` : ''}${bullets.length ? `<ul style="padding-inline-start:16px;line-height:var(--body-lh);">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>` }); }); }
  if (cvData.education.length) { mainQueue.push({ html: `<div class="teal-sec-h" style="margin-top:6px;">${h.education}</div>`, isHeader: true }); cvData.education.forEach(ed => mainQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stEd.css}"><div style="font-weight:700;color:var(--accent);">${fmt(ed.degree)}</div>${ed.university ? `<div>${fmt(ed.university)}</div>` : ''}</div>` })); }
  const sideQueue = [];
  if (cvData.skills.length) { sideQueue.push({ html: `<div class="teal-sec-h">${h.skills}</div>`, isHeader: true }); cvData.skills.forEach(sk => { const lvl = (cvData.skillLevels && cvData.skillLevels[sk]) || 4, safeKey = sk.replace(/'/g, "\\'"); sideQueue.push({ html: `<div class="teal-skill-row" style="font-size:${stSk.fontSize}px;"><span>${fmt(sk)}</span><span class="teal-pills">${[1,2,3,4,5].map(n => `<span class="teal-pill ${lvl >= n ? 'filled' : ''}" onclick="setSkillLevel('${safeKey}',${n})"></span>`).join('')}</span></div>` }); }); }
  if (cvData.references.length) { sideQueue.push({ html: `<div class="teal-sec-h" style="margin-top:8px;">${h.references}</div>`, isHeader: true }); cvData.references.forEach(r => sideQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stR.css}"><div style="font-weight:700;">${fmt(r.name)}</div>${r.role ? `<div style="color:#475569;">${fmt(r.role)}</div>` : ''}</div>` })); }
  if (cvData.languages.length) { sideQueue.push({ html: `<div class="teal-sec-h" style="margin-top:8px;">${h.languages}</div>`, isHeader: true }); cvData.languages.forEach((l, idx) => { const avg = Math.round(((l.reading || 3) + (l.writing || 3) + (l.speaking || 3) + (l.listening || 3)) / 4); sideQueue.push({ html: `<div class="teal-skill-row" style="font-size:${stL.fontSize}px;"><span style="font-weight:600;">${fmt(l.name)}</span><span class="teal-pills">${[1,2,3,4,5].map(n => `<span class="teal-pill ${avg >= n ? 'filled' : ''}" onclick="setLangDot(${idx},'reading',${n});setLangDot(${idx},'writing',${n});setLangDot(${idx},'speaking',${n});setLangDot(${idx},'listening',${n})"></span>`).join('')}</span></div>` }); }); }
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="single-fit-target" style="display:flex;flex-direction:column;height:100%;">${headerHtml}${contactBarHtml}<div class="teal-body-cols"><div class="teal-col-main">${mainQueue.map(x => x.html).join('')}</div><div class="teal-col-side">${sideQueue.map(x => x.html).join('')}</div></div>${footerHtml}</div>`], true); return; }
  const m = getPageInnerMetrics(), topH = measureHeight(headerHtml + contactBarHtml, m.pageW), footH = footerHtml ? measureHeight(footerHtml, m.pageW) : 0, bodyW = m.pageW - 44;
  const mainCols = paginateColumnQueue(mainQueue, Math.floor(bodyW * 0.55) - 10, m.pageH - topH - footH - 34, m.pageH - footH - 34), sideCols = paginateColumnQueue(sideQueue, Math.floor(bodyW * 0.45) - 10, m.pageH - topH - footH - 34, m.pageH - footH - 34), totalP = Math.max(mainCols.length, sideCols.length), pages = [];
  for (let i = 0; i < totalP; i++) pages.push(`<div style="display:flex;flex-direction:column;height:100%;">${i === 0 ? headerHtml + contactBarHtml : ''}<div class="teal-body-cols"><div class="teal-col-main">${(mainCols[i] || []).join('')}</div><div class="teal-col-side">${(sideCols[i] || []).join('')}</div></div>${i === totalP - 1 ? footerHtml : ''}</div>`);
  renderPagesToDOM(pages, false);
}
function renderAmberEditorial() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, blocks = [], secBox = (title, f) => `<div class="amber-sec-box" style="font-family:${f};">${title}</div>`, stH = getSecStyle('header');
  const contactTokens = [p.phone ? `<span class="ltr-token">${fmt(p.phone)}</span>` : '', p.email ? `<span class="ltr-token">${fmt(p.email, true)}</span>` : '', p.address ? `<span>${fmt(p.address)}</span>` : ''].filter(Boolean).join(`<span style="color:var(--accent);font-weight:800;">•</span>`);
  blocks.push({ keepTogether: true, breakBefore: false, headerHtml: '', rows: [`<div style="${stH.css}"><div style="display:flex;justify-content:center;margin-bottom:8px;">${renderAvatarHtml(p.photoSize, '3px solid #ffffff')}</div><div style="font-size:${stH.fontSize + 13}px;font-weight:800;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="color:#64748b;">${fmt(p.jobTitle)}</div>` : ''}${contactTokens ? `<div class="amber-contact-bar">${contactTokens}</div>` : ''}</div>`] });
  if (cvData.summary.trim()) { const st = getSecStyle('summary'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: '', rows: [`<div style="${st.css} text-align:center;color:var(--accent);line-height:var(--body-lh);margin-bottom:6px;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div>`] }); }
  if (cvData.experience.length) { const st = getSecStyle('experience'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secBox(h.experience, st.fontFamily), rows: cvData.experience.map(ex => { const bullets = splitBullets(ex.description); return `<div style="margin-bottom:var(--row-gap);${st.css}">${ex.period ? `<div class="amber-date-badge">${fmt(ex.period)}</div>` : ''}<div><strong>${fmt(ex.title)}</strong>${ex.company ? ` | ${fmt(ex.company)}` : ''}</div>${bullets.length ? `<ul class="amber-ul" style="line-height:var(--body-lh);">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>`; }) }); }
  if (cvData.education.length) { const st = getSecStyle('education'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secBox(h.education, st.fontFamily), rows: cvData.education.map(ed => `<div style="margin-bottom:var(--row-gap);${st.css}">${ed.period ? `<div class="amber-date-badge">${fmt(ed.period)}</div>` : ''}<div style="font-weight:800;">${fmt(ed.degree)}</div>${ed.university ? `<div>${fmt(ed.university)}</div>` : ''}${(ed.orientation || ed.gpa) ? `<div class="amber-edu-tags">${ed.orientation ? `<span class="amber-outline-tag">${h.orientation}</span><span class="amber-gray-tag">${fmt(ed.orientation)}</span>` : ''}${ed.gpa ? `<span class="amber-outline-tag">${h.gpa}</span><span class="amber-gray-tag">${fmt(ed.gpa)}</span>` : ''}</div>` : ''}</div>`) }); }
  if (cvData.skills.length) { const st = getSecStyle('skills'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secBox(h.skills, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:7px;justify-content:${st.flexJustify};">${cvData.skills.map(sk => `<span class="amber-outline-tag">${fmt(sk)}</span>`).join('')}</div>`] }); }
  if (cvData.hobbies && cvData.hobbies.length) { const st = getSecStyle('hobbies'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secBox(h.hobbies, st.fontFamily), rows: [`<ul class="amber-ul" style="${st.css}">${cvData.hobbies.map(hb => `<li>${fmt(hb)}</li>`).join('')}</ul>`] }); }
  if (cvData.languages.length) { const st = getSecStyle('languages'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secBox(h.languages, st.fontFamily), rows: [`<div class="amber-lang-grid" style="${st.css}">${cvData.languages.map(l => `<div><div style="margin-bottom:4px;"><span class="amber-outline-tag">${fmt(l.name)}</span></div>${l.levelText ? `<strong>${fmt(l.levelText)}</strong>` : ''}</div>`).join('')}</div>`] }); }
  if (cvData.socials.filter(s => s.handle).length) { const st = getSecStyle('socials'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secBox(h.socials, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:10px 20px;justify-content:${st.flexJustify};">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: 'var(--accent)', iconSize: 14 })).join('')}</div>`] }); }
  renderBlockTemplate(blocks);
}
function renderCoventryNavy() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, blocks = [], secH = (title, f, noTop = false) => `<div class="coventry-sec-h ${noTop ? 'no-top' : ''}" style="font-family:${f};">${title}</div>`;
  const renderDots10 = (key, defVal = 8) => { const lvl = (cvData.coventryLevels && cvData.coventryLevels[key]) || defVal, safeKey = key.replace(/'/g, "\\'"); return `<div class="coventry-dots10">${[1,2,3,4,5,6,7,8,9,10].map(n => `<span class="coventry-dot10 ${lvl >= n ? 'filled' : ''}" onclick="setCoventryLevel('${safeKey}',${n})"></span>`).join('')}</div>`; };
  const stH = getSecStyle('header'), stSum = getSecStyle('summary');
  const contactRows = [p.phone ? { icon: 'phone', text: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.email ? { icon: 'email', text: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null, p.address ? { icon: 'address', text: fmt(p.address) } : null].filter(Boolean);
  blocks.push({ keepTogether: true, breakBefore: false, headerHtml: '', rows: [`<div><div style="font-size:${stH.fontSize + 17}px;font-weight:800;color:#334155;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div class="coventry-banner-row"><span class="coventry-job-badge">${fmt(p.jobTitle)}</span><span class="coventry-banner-line"></span></div>` : ''}<div class="coventry-top-grid"><div>${secH(h.contact, stH.fontFamily, true)}<div style="display:flex;flex-direction:column;gap:7px;">${contactRows.map(ci => `<div style="display:flex;gap:7px;">${getIconSvg(ci.icon, 13, 'var(--accent)')}<span>${ci.text}</span></div>`).join('')}</div></div><div>${secH(h.personalStatement, stSum.fontFamily, true)}<div style="${stSum.css} line-height:var(--body-lh);">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div></div></div></div>`] });
  if (cvData.skills.length) { const st = getSecStyle('skills'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.skills, st.fontFamily), rows: [`<div class="coventry-3col">${cvData.skills.map(sk => `<div><div style="font-weight:600;">${fmt(sk)}</div>${renderDots10('sk:' + sk, 8)}</div>`).join('')}</div>`] }); }
  if (cvData.experience.length) { const st = getSecStyle('experience'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.experience, st.fontFamily), rows: cvData.experience.map(ex => { const bullets = splitBullets(ex.description); return `<div style="margin-bottom:var(--row-gap);${st.css}"><div class="flex-between"><div style="font-weight:800;">${fmt(ex.title)}</div>${ex.period ? `<strong>${fmt(ex.period)}</strong>` : ''}</div>${ex.company ? `<div>${fmt(ex.company)}</div>` : ''}${bullets.length ? `<ul class="coventry-ul">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>`; }) }); }
  if (cvData.education.length) { const st = getSecStyle('education'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.education, st.fontFamily), rows: cvData.education.map(ed => `<div style="margin-bottom:var(--row-gap);${st.css}"><div style="font-weight:800;">${fmt(ed.degree)}</div><div>${ed.university ? fmt(ed.university) : ''}</div></div>`) }); }
  if (cvData.socials.filter(s => s.handle).length) { const st = getSecStyle('socials'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.socials, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:${st.flexJustify};">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: 'var(--accent)', iconSize: 14 })).join('')}</div>`] }); }
  renderBlockTemplate(blocks);
}
function renderWellsRed() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, stH = getSecStyle('header'), stSum = getSecStyle('summary'), stEx = getSecStyle('experience'), stEd = getSecStyle('education'), stSk = getSecStyle('skills'), stS = getSecStyle('socials');
  const secH = (title, f) => `<div class="wells-sec-h" style="font-family:${f};"><span class="wells-sec-pill">${title}</span></div>`;
  const contactItems = [p.phone ? `<span style="display:inline-flex;align-items:center;gap:5px;">${getIconSvg('phone', 12, 'var(--accent)')}<span class="ltr-token">${fmt(p.phone)}</span></span>` : '', p.email ? `<span style="display:inline-flex;align-items:center;gap:5px;">${getIconSvg('email', 12, 'var(--accent)')}<span class="ltr-token">${fmt(p.email, true)}</span></span>` : '', p.address ? `<span style="display:inline-flex;align-items:center;gap:5px;">${getIconSvg('address', 12, 'var(--accent)')}<span>${fmt(p.address)}</span></span>` : ''].filter(Boolean);
  const topHtml = `<div><div class="wells-name-frame"><div style="font-size:${stH.fontSize + 15}px;font-weight:700;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div class="wells-job-ribbon">${fmt(p.jobTitle)}</div>` : ''}</div>${contactItems.length ? `<div class="wells-contact-row">${contactItems.join('')}</div>` : ''}</div>`;
  const mainQueue = [];
  if (cvData.summary.trim()) mainQueue.push({ html: `<div style="margin-bottom:var(--sec-gap);">${secH(h.personalStatement, stSum.fontFamily)}<div style="${stSum.css} line-height:var(--body-lh);">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div></div>` });
  if (cvData.experience.length) { mainQueue.push({ html: secH(h.experience, stEx.fontFamily), isHeader: true }); cvData.experience.forEach(ex => { const bullets = splitBullets(ex.description); mainQueue.push({ html: `<div class="wells-exp-row" style="${stEx.css}"><div class="wells-exp-date">${ex.period ? fmt(ex.period) : ''}</div><div class="wells-exp-body"><div style="font-weight:800;color:var(--accent);">${fmt(ex.title)}</div>${ex.company ? `<div>${fmt(ex.company)}</div>` : ''}${bullets.length ? `<ul class="wells-ul">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div></div>` }); }); }
  const sideQueue = [];
  if (cvData.education.length) { sideQueue.push({ html: secH(h.education, stEd.fontFamily), isHeader: true }); cvData.education.forEach(ed => sideQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stEd.css}"><div style="font-weight:800;color:var(--accent);">${fmt(ed.university || ed.degree)}</div></div>` })); }
  if (cvData.skills.length) sideQueue.push({ html: `<div style="margin-bottom:var(--sec-gap);">${secH(h.skills, stSk.fontFamily)}<ul class="wells-ul">${cvData.skills.map(sk => `<li>${fmt(sk)}</li>`).join('')}</ul></div>` });
  if (cvData.socials.filter(s => s.handle).length) sideQueue.push({ html: `<div style="margin-bottom:var(--sec-gap);">${secH(h.socials, stS.fontFamily)}<div style="display:flex;flex-direction:column;gap:7px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: 'var(--accent)', iconSize: 13 })).join('')}</div></div>` });
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="cv-page-inner single-fit-target">${topHtml}<div class="wells-cols"><div class="wells-col-main">${mainQueue.map(x => x.html).join('')}</div><div class="wells-col-side">${sideQueue.map(x => x.html).join('')}</div></div></div>`], true); return; }
  const m = getPageInnerMetrics(), topH = measureHeight(topHtml, m.innerW), mainCols = paginateColumnQueue(mainQueue, Math.floor(m.innerW * 0.63) - 18, m.innerH - topH, m.innerH), sideCols = paginateColumnQueue(sideQueue, Math.floor(m.innerW * 0.37) - 18, m.innerH - topH, m.innerH), pages = [];
  for (let i = 0; i < Math.max(mainCols.length, sideCols.length); i++) pages.push(`<div class="cv-page-inner">${i === 0 ? topHtml : ''}<div class="wells-cols"><div class="wells-col-main">${(mainCols[i] || []).join('')}</div><div class="wells-col-side">${(sideCols[i] || []).join('')}</div></div></div>`);
  renderPagesToDOM(pages, false);
}
function renderChesterBlue() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, blocks = [], secH = (title, f, noTop = false) => `<div class="chester-sec-h ${noTop ? 'no-top' : ''}" style="font-family:${f};">${title}</div>`, stH = getSecStyle('header'), stSum = getSecStyle('summary');
  const contactRows = [p.phone ? { icon: 'phone', text: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.email ? { icon: 'email', text: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null, p.address ? { icon: 'address', text: fmt(p.address) } : null].filter(Boolean);
  blocks.push({ keepTogether: true, breakBefore: false, headerHtml: '', rows: [`<div class="chester-banner"><div class="chester-banner-content"><div style="font-size:${stH.fontSize + 17}px;font-weight:800;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="margin-top:6px;">${fmt(p.jobTitle)}</div>` : ''}</div></div><div class="chester-top-row"><div class="chester-top-main">${secH(h.personalStatement, stSum.fontFamily, true)}<div style="${stSum.css} line-height:var(--body-lh);">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div></div><div class="chester-top-contact">${contactRows.map(ci => `<div style="display:flex;gap:8px;">${getIconSvg(ci.icon, 13, 'var(--accent)')}<span>${ci.text}</span></div>`).join('')}</div></div>`] });
  if (cvData.experience.length) { const st = getSecStyle('experience'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.experience, st.fontFamily), rows: cvData.experience.map(ex => { const bullets = splitBullets(ex.description); return `<div style="margin-bottom:var(--row-gap);${st.css}"><div style="font-weight:800;color:var(--accent);">${fmt(ex.title)}</div>${bullets.length ? `<ul class="chester-ul">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>`; }) }); }
  if (cvData.education.length) { const st = getSecStyle('education'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.education, st.fontFamily), rows: cvData.education.map(ed => `<div style="margin-bottom:var(--row-gap);${st.css}"><div style="font-weight:800;color:var(--accent);">${fmt(ed.degree)}</div></div>`) }); }
  if (cvData.skills.length) { const st = getSecStyle('skills'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.skills, st.fontFamily), rows: [`<ul class="chester-ul">${cvData.skills.map(sk => `<li>${fmt(sk)}</li>`).join('')}</ul>`] }); }
  if (cvData.socials.filter(s => s.handle).length) { const st = getSecStyle('socials'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.socials, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:${st.flexJustify};">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: 'var(--accent)', iconSize: 14 })).join('')}</div>`] }); }
  renderBlockTemplate(blocks);
}
function renderBoudicaSlate() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, stH = getSecStyle('header'), stSum = getSecStyle('summary'), stEx = getSecStyle('experience'), stEd = getSecStyle('education'), stSk = getSecStyle('skills'), stS = getSecStyle('socials');
  const contactItems = [p.phone ? { icon: 'phone', text: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.email ? { icon: 'email', text: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null, p.address ? { icon: 'address', text: fmt(p.address) } : null].filter(Boolean);
  const sideQueue = [];
  if (contactItems.length) sideQueue.push({ html: `<div class="boudica-contact-wrap"><div class="boudica-icon-strip">${contactItems.map(ci => getIconSvg(ci.icon, 12, '#ffffff')).join('')}</div><div class="boudica-contact-texts">${contactItems.map(ci => `<div>${ci.text}</div>`).join('')}</div></div>` });
  if (cvData.skills.length) sideQueue.push({ html: `<div><div class="boudica-sec-h">${h.skills}</div><ul class="boudica-ul">${cvData.skills.map(sk => `<li>${fmt(sk)}</li>`).join('')}</ul></div>` });
  if (cvData.socials.filter(s => s.handle).length) sideQueue.push({ html: `<div><div class="boudica-sec-h">${h.socials}</div><div style="display:flex;flex-direction:column;gap:7px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#334155', iconColor: 'var(--accent)', iconSize: 13 })).join('')}</div></div>` });
  const mainQueue = [{ html: `<div><div style="font-size:${stH.fontSize + 17}px;font-weight:800;color:var(--accent);">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-weight:700;margin-top:3px;">${fmt(p.jobTitle)}</div>` : ''}${cvData.summary.trim() ? `<div style="${stSum.css} margin-top:8px;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div>` : ''}</div>` }];
  if (cvData.experience.length) { mainQueue.push({ html: `<div class="boudica-sec-h">${h.experience}</div>`, isHeader: true }); cvData.experience.forEach(ex => { const bullets = splitBullets(ex.description); mainQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stEx.css}"><div class="flex-between"><span class="boudica-title-pill">${fmt(ex.title)}</span>${ex.period ? `<span>${fmt(ex.period)}</span>` : ''}</div>${bullets.length ? `<ul class="boudica-ul">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>` }); }); }
  if (cvData.education.length) { mainQueue.push({ html: `<div class="boudica-sec-h">${h.education}</div>`, isHeader: true }); cvData.education.forEach(ed => mainQueue.push({ html: `<div style="margin-bottom:var(--row-gap);${stEd.css}"><span class="boudica-title-pill">${fmt(ed.degree)}</span></div>` })); }
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="cv-page-inner boudica-page-bg single-fit-target"><div class="boudica-cols"><aside class="boudica-side">${sideQueue.map(x => x.html).join('')}</aside><main class="boudica-main">${mainQueue.map(x => x.html).join('')}</main></div></div>`], true); return; }
  const m = getPageInnerMetrics(), sideCols = paginateColumnQueue(sideQueue, Math.floor(m.innerW * 0.31) - 11, m.innerH, m.innerH), mainCols = paginateColumnQueue(mainQueue, Math.floor(m.innerW * 0.69) - 11, m.innerH, m.innerH), pages = [];
  for (let i = 0; i < Math.max(sideCols.length, mainCols.length); i++) pages.push(`<div class="cv-page-inner boudica-page-bg"><div class="boudica-cols"><aside class="boudica-side">${(sideCols[i] || []).join('')}</aside><main class="boudica-main">${(mainCols[i] || []).join('')}</main></div></div>`);
  renderPagesToDOM(pages, false);
}
function renderSimpleMinimal() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, blocks = [], secH = (title, f) => `<div class="simple-sec-h" style="font-family:${f};">${title}</div>`, stH = getSecStyle('header');
  const contactTokens = [p.phone ? `<span class="ltr-token">${fmt(p.phone)}</span>` : '', p.email ? `<span class="ltr-token">${fmt(p.email, true)}</span>` : '', p.address ? `<span>${fmt(p.address)}</span>` : ''].filter(Boolean).join(`<span style="color:#94a3b8;">|</span>`);
  blocks.push({ keepTogether: true, breakBefore: false, headerHtml: '', rows: [`<div style="${stH.css} text-align:center;"><div style="font-size:${stH.fontSize + 15}px;font-weight:800;">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="color:#64748b;">${fmt(p.jobTitle)}</div>` : ''}<div class="simple-divider"><span class="simple-divider-thin"></span><span class="simple-divider-thick"></span></div>${contactTokens ? `<div class="simple-contact-bar">${contactTokens}</div>` : ''}</div>`] });
  if (cvData.summary.trim()) { const st = getSecStyle('summary'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.personalStatement, st.fontFamily), rows: [`<div style="${st.css} line-height:var(--body-lh);">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div>`] }); }
  if (cvData.experience.length) { const st = getSecStyle('experience'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.experience, st.fontFamily), rows: cvData.experience.map(ex => { const bullets = splitBullets(ex.description); return `<div style="margin-bottom:var(--row-gap);${st.css}"><div class="flex-between"><div style="font-weight:800;">${fmt(ex.title)}</div>${ex.period ? `<div>${fmt(ex.period)}</div>` : ''}</div>${bullets.length ? `<ul class="simple-ul">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>`; }) }); }
  if (cvData.education.length) { const st = getSecStyle('education'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.education, st.fontFamily), rows: cvData.education.map(ed => `<div style="margin-bottom:var(--row-gap);${st.css}"><div style="font-weight:800;">${fmt(ed.degree)}</div></div>`) }); }
  if (cvData.skills.length) { const st = getSecStyle('skills'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.skills, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:${st.flexJustify};">${cvData.skills.map(sk => `<span>• ${fmt(sk)}</span>`).join('')}</div>`] }); }
  if (cvData.socials.filter(s => s.handle).length) { const st = getSecStyle('socials'); blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: secH(h.socials, st.fontFamily), rows: [`<div style="display:flex;flex-wrap:wrap;gap:10px 20px;justify-content:${st.flexJustify};">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: 'var(--accent)', iconSize: 14 })).join('')}</div>`] }); }
  renderBlockTemplate(blocks);
}
function renderOliverDiagonal() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, d = I18N[cvData.uiLang].form, isFa = cvData.uiLang === 'fa', stH = getSecStyle('header'), stSum = getSecStyle('summary'), stEx = getSecStyle('experience'), stEd = getSecStyle('education'), stSk = getSecStyle('skills'), stS = getSecStyle('socials');
  const wedgePoints = isFa ? '0,0 78,44 100,24 100,46 0,46' : '0,24 22,44 100,0 100,46 0,46';
  const photoBlockHtml = `<div class="oliver-photo-wrap" onclick="document.getElementById('avatar-file-input').click()">${p.photo ? `<img src="${p.photo}" alt="Profile" style="object-position:${p.photoX}% ${p.photoY}%;transform:scale(${p.photoZoom});" />` : `<div class="avatar-placeholder" style="height:100%;padding-bottom:32px;"><span>${d.clickPhoto}</span></div>`}<svg class="oliver-photo-wedge" viewBox="0 0 100 46" preserveAspectRatio="none"><polygon points="${wedgePoints}" fill="var(--accent)"/></svg></div>`;
  const sideQueue = [];
  if (cvData.education.length) { sideQueue.push({ html: `<div class="oliver-side-h">${h.education}</div>`, isHeader: true }); cvData.education.forEach(ed => sideQueue.push({ html: `<div style="margin-bottom:8px;"><div style="font-weight:700;">${fmt(ed.degree)}</div>${ed.university ? `<div>${fmt(ed.university)}</div>` : ''}</div>` })); }
  if (cvData.skills.length) sideQueue.push({ html: `<div><div class="oliver-side-h">${h.skills}</div><ul style="padding-inline-start:16px;">${cvData.skills.map(sk => `<li>${fmt(sk)}</li>`).join('')}</ul></div>` });
  if (cvData.socials.filter(s => s.handle).length) sideQueue.push({ html: `<div><div class="oliver-side-h">${h.socials}</div><div style="display:flex;flex-direction:column;gap:7px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#f8fafc', iconColor: '#ffffff', iconSize: 12 })).join('')}</div></div>` });
  const contactItems = [p.phone ? { icon: 'phone', text: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.address ? { icon: 'address', text: fmt(p.address) } : null, p.email ? { icon: 'email', text: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null].filter(Boolean);
  const mainTopHtml = `<div><div class="oliver-header-block"><div style="font-size:${stH.fontSize + 19}px;font-weight:800;color:var(--accent);">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-weight:700;margin-top:4px;">${fmt(p.jobTitle)}</div>` : ''}</div>${contactItems.length ? `<div class="oliver-contact-strip">${contactItems.map(ci => `<div style="display:flex;align-items:center;gap:7px;">${getIconSvg(ci.icon, 13, 'var(--accent)')}<span>${ci.text}</span></div>`).join('')}</div>` : ''}</div>`;
  const mainQueue = [];
  if (cvData.summary.trim()) mainQueue.push({ html: `<div><div class="oliver-main-h">${h.summary}</div><div style="${stSum.css} line-height:var(--body-lh);">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div></div>` });
  if (cvData.experience.length) { mainQueue.push({ html: `<div class="oliver-main-h">${h.experience}</div>`, isHeader: true }); cvData.experience.forEach(ex => { const bullets = splitBullets(ex.description); mainQueue.push({ html: `<div class="oliver-exp-row" style="${stEx.css}"><div class="oliver-exp-left">${ex.period ? `<strong style="color:var(--accent);">${fmt(ex.period)}</strong>` : ''}</div><div class="oliver-exp-right"><div style="font-weight:800;">${fmt(ex.title)}</div>${bullets.length ? `<ul class="oliver-ul">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div></div>` }); }); }
  if (getCurrentPageMode() === 'single') { renderPagesToDOM([`<div class="single-fit-target" style="display:flex;flex-direction:column;height:100%;"><div class="oliver-top-bar"></div><div class="oliver-layout"><aside class="oliver-sidebar">${photoBlockHtml}<div class="oliver-side-body">${sideQueue.map(x => x.html).join('')}</div></aside><main class="oliver-main">${mainTopHtml}<div class="oliver-main-body">${mainQueue.map(x => x.html).join('')}</div></main></div></div>`], true); return; }
  const m = getPageInnerMetrics(), mainTopH = measureHeight(mainTopHtml, Math.floor(m.pageW * 0.69)), sideCols = paginateColumnQueue(sideQueue, Math.floor(m.pageW * 0.31) - 32, m.pageH - 233, m.pageH - 38), mainCols = paginateColumnQueue(mainQueue, Math.floor(m.pageW * 0.69) - 44, m.pageH - mainTopH - 42, m.pageH - 42), pages = [];
  for (let i = 0; i < Math.max(sideCols.length, mainCols.length); i++) pages.push(`<div style="display:flex;flex-direction:column;height:100%;"><div class="oliver-top-bar"></div><div class="oliver-layout"><aside class="oliver-sidebar">${i === 0 ? photoBlockHtml : ''}<div class="oliver-side-body">${(sideCols[i] || []).join('')}</div></aside><main class="oliver-main">${i === 0 ? mainTopHtml : ''}<div class="oliver-main-body">${(mainCols[i] || []).join('')}</div></main></div></div>`);
  renderPagesToDOM(pages, false);
}
function renderOxfordClassic() {
  const h = I18N[cvData.uiLang].headings, p = cvData.personal, isFa = cvData.uiLang === 'fa', blocks = [], stH = getSecStyle('header');
  const contactCards = [p.phone ? { icon: 'phone', label: h.phone, val: `<span class="ltr-token">${fmt(p.phone)}</span>` } : null, p.address ? { icon: 'address', label: h.address, val: fmt(p.address) } : null, p.email ? { icon: 'email', label: h.email, val: `<span class="ltr-token">${fmt(p.email, true)}</span>` } : null, p.website ? { icon: 'website', label: h.website, val: `<span class="ltr-token">${fmt(p.website, true)}</span>` } : null].filter(Boolean);
  blocks.push({ keepTogether: true, breakBefore: false, headerHtml: '', rows: [`<div class="oxford-header" style="font-family:${stH.fontFamily};"><div style="font-size:${stH.fontSize + 17}px;font-weight:800;color:var(--accent);">${fmt(p.fullName)}</div>${p.jobTitle ? `<div style="font-size:${stH.fontSize + 1.5}px;color:#64748b;margin-top:4px;text-transform:uppercase;">${fmt(p.jobTitle)}</div>` : ''}${contactCards.length ? `<div class="oxford-contact-grid">${contactCards.map(c => `<div class="oxford-contact-item"><div class="oxford-icon-box">${getIconSvg(c.icon, 15, '#64748b')}<span class="oxford-icon-underline"></span></div><div style="font-size:${Math.max(9.5, stH.fontSize - 0.5)}px;line-height:1.5;min-width:0;"><div style="color:#475569;font-weight:600;">${c.label}:</div><div style="color:#334155;word-break:break-word;">${c.val}</div></div></div>`).join('')}</div>` : ''}</div>`] });
  let hasBody = false;
  const addSec = (title, st, itemRows) => {
    if (!itemRows || !itemRows.length) return;
    const divHtml = hasBody ? `<div class="oxford-sec-divider"></div>` : ''; hasBody = true;
    const first = `${divHtml}<div class="oxford-row" style="font-family:${st.fontFamily};"><div class="oxford-label-col">${title}</div><div class="oxford-content-col">${itemRows[0]}</div></div>`;
    const rest = itemRows.slice(1).map(r => `<div class="oxford-row" style="font-family:${st.fontFamily};"><div class="oxford-label-col"></div><div class="oxford-content-col">${r}</div></div>`);
    blocks.push({ keepTogether: st.keepTogether, breakBefore: st.breakBefore, headerHtml: '', rows: [first, ...rest] });
  };
  if (cvData.summary.trim()) { const st = getSecStyle('summary'); addSec(h.summary, st, [`<div style="${st.css} line-height:var(--body-lh);color:#1e293b;">${fmt(cvData.summary).replace(/\n/g, '<br/>')}</div>`]); }
  if (cvData.education.length) { const st = getSecStyle('education'); addSec(h.education, st, cvData.education.map(ed => { const instLoc = [ed.university, ed.location].filter(Boolean).map(v => fmt(v)).join(isFa ? '، ' : ', '); return `<div class="oxford-edu-row" style="${st.css}"><div class="oxford-edu-date">${ed.period ? fmt(ed.period) : ''}</div><div class="oxford-edu-body"><div style="font-weight:800;color:#0f172a;font-size:${st.fontSize + 0.5}px;">${instLoc || fmt(ed.degree)}</div>${instLoc && ed.degree ? `<div style="color:#1e293b;margin-top:2px;">${fmt(ed.degree)}</div>` : ''}${ed.orientation ? `<div style="color:#334155;margin-top:4px;"><em><strong>${h.orientation}:</strong></em> ${fmt(ed.orientation)}</div>` : ''}${ed.gpa ? `<div style="color:#334155;margin-top:2px;"><em><strong>${h.gpa}:</strong></em> ${fmt(ed.gpa)}</div>` : ''}</div></div>`; })); }
  if (cvData.experience.length) { const st = getSecStyle('experience'); addSec(h.experience, st, cvData.experience.map(ex => { const bullets = splitBullets(ex.description), compLoc = [ex.company, ex.location].filter(Boolean).map(v => fmt(v)).join(isFa ? '، ' : ', '), rolePeriod = [ex.title, ex.period].filter(Boolean).map(v => fmt(v)).join(isFa ? '، ' : ', '); return `<div style="margin-bottom:var(--row-gap);${st.css}"><div style="font-weight:800;color:#0f172a;font-size:${st.fontSize + 0.5}px;">${compLoc || fmt(ex.title)}</div>${(compLoc && rolePeriod) ? `<div style="color:#334155;font-weight:500;margin-top:1px;">${rolePeriod}</div>` : (ex.period ? `<div style="color:#334155;margin-top:1px;">${fmt(ex.period)}</div>` : '')}${bullets.length ? `<ul class="oxford-ul" style="line-height:var(--body-lh);">${bullets.map(b => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}</div>`; })); }
  if (cvData.skills.length) { const st = getSecStyle('skills'); addSec(h.skills, st, [`<div style="display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:${st.flexJustify};font-size:${st.fontSize}px;">${cvData.skills.map(sk => `<span>• ${fmt(sk)}</span>`).join('')}</div>`]); }
  if (cvData.languages.length) { const st = getSecStyle('languages'); addSec(h.languages, st, [`<div style="display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:${st.flexJustify};font-size:${st.fontSize}px;">${cvData.languages.map(l => `<span><strong>${fmt(l.name)}</strong>${l.levelText ? ` (${fmt(l.levelText)})` : ''}</span>`).join('')}</div>`]); }
  if (cvData.hobbies && cvData.hobbies.length) { const st = getSecStyle('hobbies'); addSec(h.hobbies, st, [`<ul class="oxford-ul" style="${st.css} line-height:1.6;margin-top:0;">${cvData.hobbies.map(hb => `<li>${fmt(hb)}</li>`).join('')}</ul>`]); }
  if (cvData.references.length) { const st = getSecStyle('references'); addSec(h.references, st, [`<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;${st.css}">${cvData.references.map(r => `<div style="line-height:1.55;"><div style="font-weight:700;color:#0f172a;">${fmt(r.name)}</div>${r.role ? `<div style="color:#334155;">${fmt(r.role)}</div>` : ''}${r.phone ? `<div style="color:#64748b;"><span class="ltr-token">${fmt(r.phone)}</span></div>` : ''}${r.email ? `<div style="color:#64748b;"><span class="ltr-token">${fmt(r.email, true)}</span></div>` : ''}</div>`).join('')}</div>`]); }
  if (cvData.socials.filter(s => s.handle).length) { const st = getSecStyle('socials'); addSec(h.socials, st, [`<div style="display:flex;flex-wrap:wrap;gap:10px 20px;justify-content:${st.flexJustify};font-size:${st.fontSize}px;">${cvData.socials.filter(s => s.handle).map(s => renderSocialItemHtml(s, { color: '#1e293b', iconColor: 'var(--accent)', iconSize: 14 })).join('')}</div>`]); }
  renderBlockTemplate(blocks);
}

function renderCV() {
  applyThemeVars();
  switch (cvData.templateId) {
    case 'modern-navy': renderModernNavy(); break;
    case 'charcoal-minimal': renderCharcoalMinimal(); break;
    case 'teal-creative': renderTealCreative(); break;
    case 'amber-editorial': renderAmberEditorial(); break;
    case 'coventry-navy': renderCoventryNavy(); break;
    case 'wells-red': renderWellsRed(); break;
    case 'chester-blue': renderChesterBlue(); break;
    case 'boudica-slate': renderBoudicaSlate(); break;
    case 'simple-minimal': renderSimpleMinimal(); break;
    case 'oliver-diagonal': renderOliverDiagonal(); break;
    case 'oxford-classic': renderOxfordClassic(); break;
    default: renderClassicBlue(); break;
  }
}
function refreshAll() { applyThemeVars(); syncToolbarUI(); renderTabs(); renderEditorForm(); renderCV(); }
function printCV() { window.print(); }

function loadScriptWithFallback(urls, checkGlobal) {
  return new Promise((resolve, reject) => {
    if (checkGlobal()) return resolve();
    let idx = 0;
    const tryNext = () => { if (idx >= urls.length) return reject(new Error('CDN load failed')); const s = document.createElement('script'); s.src = urls[idx++]; s.onload = () => checkGlobal() ? resolve() : tryNext(); s.onerror = tryNext; document.head.appendChild(s); };
    tryNext();
  });
}

async function downloadDirectPDF() {
  const btn = document.getElementById('ui-btn-pdf'), d = I18N[cvData.uiLang], origText = btn.textContent; btn.disabled = true;
  try {
    await loadScriptWithFallback(['https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js', 'https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'], () => window.jspdf && typeof window.jspdf.jsPDF === 'function');
    let useNativeEngine = false;
    try {
      await loadScriptWithFallback(['https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js', 'https://unpkg.com/html-to-image@1.11.11/dist/html-to-image.js'], () => window.htmlToImage && typeof window.htmlToImage.toJpeg === 'function');
      useNativeEngine = true;
    } catch (e) { useNativeEngine = false; }

    const { jsPDF } = window.jspdf, isLetter = cvData.pageSize === 'letter', pdfW = isLetter ? 215.9 : 210, pdfH = isLetter ? 279.4 : 297;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [pdfW, pdfH] });
    const pages = Array.from(document.querySelectorAll('#pages-wrapper .cv-page'));
    const stage = document.createElement('div');
    stage.style.cssText = 'position:fixed;left:-99999px;top:0;z-index:-1;background:#ffffff;';
    if (cvData.uiLang === 'fa') stage.setAttribute('dir', 'rtl');
    document.body.appendChild(stage);
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    for (let i = 0; i < pages.length; i++) {
      btn.textContent = d.pdfBuilding.replace('{n}', i + 1).replace('{t}', pages.length);
      const clone = pages[i].cloneNode(true);
      clone.style.boxShadow = 'none'; clone.style.margin = '0';
      if (cvData.uiLang === 'fa') {
        clone.setAttribute('dir', 'rtl'); clone.style.letterSpacing = 'normal'; clone.style.textTransform = 'none';
        clone.querySelectorAll('*').forEach(el => { el.style.letterSpacing = 'normal'; el.style.textTransform = 'none'; });
      }
      stage.innerHTML = ''; stage.appendChild(clone);

      let imgData = null;
      if (useNativeEngine) {
        try { imgData = await window.htmlToImage.toJpeg(clone, { quality: 0.96, pixelRatio: 2, backgroundColor: '#ffffff', width: clone.offsetWidth, height: clone.offsetHeight }); }
        catch (err) { useNativeEngine = false; }
      }
      if (!imgData) {
        await loadScriptWithFallback(['https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js', 'https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js'], () => typeof window.html2canvas === 'function');
        const canvas = await window.html2canvas(clone, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#ffffff', logging: false });
        imgData = canvas.toDataURL('image/jpeg', 0.96);
      }
      if (i > 0) pdf.addPage([pdfW, pdfH], 'portrait');
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH, undefined, 'FAST');
    }
    document.body.removeChild(stage);
    const safeName = (cvData.personal.fullName || 'resume').trim().replace(/\s+/g, '_');
    pdf.save(`${safeName}_CV.pdf`);
    showToast(d.pdfDone);
  } catch (err) { console.error(err); showToast(d.pdfErr); }
  finally { btn.disabled = false; btn.textContent = origText; }
}

function toggleDataMenu(e) { e.stopPropagation(); document.getElementById('data-dropdown').classList.toggle('open'); }
document.addEventListener('click', () => { const dd = document.getElementById('data-dropdown'); if (dd) dd.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isTemplatesModalOpen()) closeTemplatesModal(); });
function loadSample(lang) { const photoKeep = cvData.personal.photo; cvData = JSON.parse(JSON.stringify(lang === 'en' ? SAMPLE_EN : SAMPLE_FA)); if (photoKeep) cvData.personal.photo = photoKeep; saveData(); refreshAll(); }
function exportJsonBackup() { const blob = new Blob([JSON.stringify(cvData, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'cv-backup.json'; a.click(); URL.revokeObjectURL(url); }
function importJsonBackup(e) { const file = e.target.files && e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { cvData = mergeWithDefaults(JSON.parse(reader.result)); saveData(); refreshAll(); } catch (err) {} }; reader.readAsText(file); e.target.value = ''; }
function openResetModal() { const f = I18N[cvData.uiLang].form; document.getElementById('ui-reset-title').textContent = f.resetTitle; document.getElementById('ui-reset-desc').textContent = f.resetDesc; document.getElementById('ui-reset-cancel').textContent = f.cancel; document.getElementById('ui-reset-confirm').textContent = f.confirm; document.getElementById('reset-modal').classList.add('open'); }
function closeResetModal() { document.getElementById('reset-modal').classList.remove('open'); }
function confirmReset() { localStorage.removeItem(STORAGE_KEY); cvData = JSON.parse(JSON.stringify(SAMPLE_FA)); saveData(); closeResetModal(); refreshAll(); }

window.addEventListener('DOMContentLoaded', async () => {
  cvData = loadData();
  await tryLoadFromPythonServer();
  refreshAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderCV());
});