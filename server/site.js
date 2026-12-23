const KINDS = ['研究報告', '論文', '政策建議'];
export default {
  roles: ['admin', 'editor', 'researcher'], adminRole: 'admin', registerRoles: [],
  cms: {
    writers: ['admin', 'editor', 'researcher'], publishers: ['admin', 'editor'], topics: ['研究合作', '媒體採訪', '活動', '更正內容', '其他'],
    types: {
      research: { label: '研究成果', filters: ['kind', 'area'], fields: [{ name: 'kind', label: '類型', type: 'select', required: true, options: KINDS.map((k) => [k, k]) }, { name: 'area', label: '研究領域', type: 'select', optionsFrom: 'area' }, { name: 'authors', label: '作者', type: 'lines', rows: 3, required: true, hint: '每行一位' }, { name: 'pdf', label: '全文 PDF', type: 'file' }, { name: 'method', label: '研究方法與限制', type: 'textarea', rows: 4, max: 3000 }, { name: 'funding', label: '經費來源', max: 200 }] },
      area: { label: '研究領域', omit: ['cover'] },
      event: { label: '活動', registration: true, fields: [{ name: 'date', label: '日期', type: 'date', required: true }, { name: 'time', label: '時間', max: 40 }, { name: 'location', label: '地點', max: 120 }, { name: 'speakers', label: '講者', type: 'lines', rows: 3, hint: '每行一位' }, { name: 'open', label: '開放線上報名', type: 'check' }, { name: 'capacity', label: '名額', type: 'number', min: 1, hint: '留空代表不限' }] },
      news: { label: '新聞' },
      person: { label: '團隊成員', fields: [{ name: 'role', label: '職稱', max: 80, required: true }] },
    },
    settingsDefault: { name: '智庫名稱', tagline: '用研究回答政策問題', statement: '在後台「網站設定」填寫首頁主張' },
    settings: [{ name: 'name', label: '機構名稱', required: true, max: 60 }, { name: 'tagline', label: '一句話介紹', max: 80 }, { name: 'statement', label: '首頁主張', type: 'textarea', rows: 3, max: 200 }, { name: 'intro', label: '機構介紹', type: 'textarea', rows: 7, max: 4000 }, { name: 'history', label: '沿革', type: 'textarea', rows: 5, max: 4000 }, { name: 'funding', label: '經費與獨立性說明', type: 'textarea', rows: 4, max: 2000 }, { name: 'address', label: '地址', max: 120 }, { name: 'phone', label: '電話', max: 40 }, { name: 'email', label: '電子郵件', type: 'email' }, { name: 'hours', label: '服務時間', max: 80 }],
  },
};
