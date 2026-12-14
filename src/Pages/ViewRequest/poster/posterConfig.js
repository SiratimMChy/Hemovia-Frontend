export const LOGO_PATH = 'M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zm3 16H9v-2h6v2zm0-5h-2v2h-2v-2H9v-2h2V9h2v2h2v2z';
export const PHONE_PATH = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z';
export const POSTER_FONT = '"Hind Siliguri", "Noto Sans Bengali", "Nirmala UI", "Segoe UI", Arial, sans-serif';

export const GROUP_NAMES = {
    bn: {
        'O+': 'ও পজিটিভ', 'O-': 'ও নেগেটিভ',
        'A+': 'এ পজিটিভ', 'A-': 'এ নেগেটিভ',
        'B+': 'বি পজিটিভ', 'B-': 'বি নেগেটিভ',
        'AB+': 'এবি পজিটিভ', 'AB-': 'এবি নেগেটিভ',
    },
    en: {
        'O+': 'O Positive', 'O-': 'O Negative',
        'A+': 'A Positive', 'A-': 'A Negative',
        'B+': 'B Positive', 'B-': 'B Negative',
        'AB+': 'AB Positive', 'AB-': 'AB Negative',
    },
};

export const POSTER_COPY = {
    bn: {
        brand: 'হিমোবিয়া',
        brandSub: 'স্বেচ্ছায় রক্তদান প্ল্যাটফর্ম',
        tag: 'জরুরি',
        title: 'জরুরি রক্তের প্রয়োজন',
        subtitle: (g) => `রোগীর জন্য জরুরি ${g} রক্ত দরকার।`,
        lblPatient: 'রোগীর নাম',
        lblGroup: 'রক্তের গ্রুপ',
        lblHospital: 'হাসপাতাল',
        lblAddress: 'ঠিকানা',
        lblDate: 'তারিখ ও সময়',
        lblReason: 'রোগীর অবস্থা / কারণ',
        lblPhone: 'যোগাযোগ নম্বর (রোগীর স্বজন)',
        tagline: 'একটি রক্তদান বাঁচাতে পারে প্রাণ।',
        footerBrand: 'হিমোবিয়া',
        footerLine: 'স্বেচ্ছায় রক্তদান · রক্ত কেনাবেচা সম্পূর্ণ নিষিদ্ধ',
        qrTitle: 'যুক্ত হতে স্ক্যান করুন',
        qrSub: 'অ্যাকাউন্ট খুলতে',
        fallback: 'উল্লেখ নেই',
        flexible: 'আলোচনা সাপেক্ষে',
        defaultReason: 'জরুরি প্রয়োজন',
    },
    en: {
        brand: 'Hemovia',
        brandSub: 'Voluntary Blood Donation',
        tag: 'Urgent',
        title: 'Urgent Blood Needed',
        subtitle: (g) => `Urgent ${g} blood is needed for a patient.`,
        lblPatient: 'Patient Name',
        lblGroup: 'Blood Group',
        lblHospital: 'Hospital',
        lblAddress: 'Address',
        lblDate: 'Date & Time',
        lblReason: 'Condition / Reason',
        lblPhone: 'Contact Number (Attendant)',
        tagline: 'One blood donation can save a life.',
        footerBrand: 'Hemovia',
        footerLine: 'Voluntary donation only · Selling blood is prohibited',
        qrTitle: 'Scan to join us',
        qrSub: 'Create an account',
        fallback: 'Not specified',
        flexible: 'Flexible',
        defaultReason: 'Emergency requirement',
    },
};
