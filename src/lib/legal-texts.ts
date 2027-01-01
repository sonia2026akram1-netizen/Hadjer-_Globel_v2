export const TERMS_VERSION = "2026-01-v1";
export const PRIVACY_VERSION = "2026-01-v1";

export type LegalSection = {
  heading: string;
  body: string;
};

export type LegalDocument = {
  title: string;
  version: string;
  updatedLabel: string;
  summary: string;
  sections: LegalSection[];
};

export const TERMS_DOCUMENT: LegalDocument = {
  title: "شروط الاستخدام",
  version: TERMS_VERSION,
  updatedLabel: "آخر تحديث",
  summary:
    "باستخدامك هاجر مول العالمي فإنك توافق على توفير معلومات صحيحة، واحترام قوانين بلدك وبلد المحل، وعدم استخدام الموقع لأي غرض مخالف.",
  sections: [
    {
      heading: "القبول والالتزام بالقوانين",
      body: "باستخدامك هاجر مول العالمي فإنك توافق على توفير معلومات صحيحة، واحترام قوانين بلدك وبلد المحل، وعدم استخدام الموقع لأي غرض مخالف.",
    },
    {
      heading: "دور المنصة ومسؤولية التاجر",
      body: "المول وسيط تقني بين التاجر والزبون ولا يضمن جودة السلع؛ مسؤولية المنتج والشحن تقع على التاجر.",
    },
    {
      heading: "تعليق الحسابات والمحلات المخالفة",
      body: "تحتفظ إدارة المول بحق تعليق أي حساب أو محل يخالف الشروط.",
    },
  ],
};

export const PRIVACY_DOCUMENT: LegalDocument = {
  title: "سياسة الخصوصية",
  version: PRIVACY_VERSION,
  updatedLabel: "آخر تحديث",
  summary:
    "نجمع فقط البيانات اللازمة لإتمام الطلب، ولا نبيع بياناتك لأي طرف ثالث، ويمكنك طلب حذفها في أي وقت.",
  sections: [
    {
      heading: "البيانات التي نجمعها",
      body: "نجمع فقط البيانات اللازمة لإتمام الطلب: الاسم، الهاتف، الولاية/العنوان، تفاصيل الطلب، والصور/الرسائل التي ترسلها.",
    },
    {
      heading: "حماية البيانات ومن يطّلع عليها",
      body: "لا نبيع بياناتك لأي طرف ثالث. يطّلع على بيانات الطلب صاحب المحل المعني وإدارة المول فقط.",
    },
    {
      heading: "حق حذف البيانات",
      body: "يمكنك طلب حذف بياناتك عبر التواصل مع الإدارة.",
    },
  ],
};
