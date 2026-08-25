/**
 * Kins Diagnostic CMS & Admin Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // State Initialization & Storage
  // -------------------------------------------------------------
  let categories = JSON.parse(localStorage.getItem('kins_categories')) || window.DEFAULT_CATEGORIES;
  let rules = JSON.parse(localStorage.getItem('kins_rules')) || window.DEFAULT_SCORING_RULES;

  let currentTab = 'overview';
  let simState = {
    categoryId: 1,
    mode: 'twoScale', // 'twoScale' or 'fiveScale'
    userName: '김킨스',
    answers: { 1: 'N', 2: 'N', 3: 'N', 4: 'N', 5: 'N' }
  };

  // -------------------------------------------------------------
  // DOM Elements Selection
  // -------------------------------------------------------------
  const navItems = document.querySelectorAll('.nav-item');
  const tabContents = document.querySelectorAll('.tab-content');
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  const themeToggleBtn = document.getElementById('btn-theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeText = document.getElementById('theme-text');
  const btnResetDefaults = document.getElementById('btn-reset-defaults');
  const btnQuickSim = document.getElementById('btn-quick-sim');
  const btnGoCms = document.getElementById('btn-go-cms');

  // Overview DOM
  const overviewTbody = document.getElementById('overview-matrix-tbody');
  const kpiCategories = document.getElementById('kpi-categories');
  const kpiTypes = document.getElementById('kpi-types');
  const sidebarTotalTypes = document.getElementById('sidebar-total-types');

  // Rules DOM
  const ruleTwoY = document.getElementById('rule-two-y');
  const ruleTwoN = document.getElementById('rule-two-n');
  const ruleFiveDaily = document.getElementById('rule-five-daily');
  const ruleFiveOften = document.getElementById('rule-five-often');
  const ruleFiveNormal = document.getElementById('rule-five-normal');
  const ruleFiveRarely = document.getElementById('rule-five-rarely');
  const ruleFiveNever = document.getElementById('rule-five-never');
  const ruleThreshA = document.getElementById('rule-thresh-a');
  const ruleThreshC = document.getElementById('rule-thresh-c');
  const ruleThreshBLabel = document.getElementById('rule-thresh-b-label');
  const ruleTiebreak = document.getElementById('rule-tiebreak');
  const ruleHeaderTemplate = document.getElementById('rule-header-template');
  const btnSaveRules = document.getElementById('btn-save-rules');

  // CMS DOM
  const cmsCategoryList = document.getElementById('cms-category-list');
  const cmsSearchInput = document.getElementById('cms-search-input');
  const btnCollapseAll = document.getElementById('btn-collapse-all');
  const btnExpandAll = document.getElementById('btn-expand-all');
  const btnAddCategory = document.getElementById('btn-add-category');

  // Modal DOM (Category Wizard: Create & Full-Edit)
  const categoryWizardModal = document.getElementById('category-wizard-modal');
  const formCategoryWizard = document.getElementById('form-category-wizard');
  const wizardModalTitle = document.getElementById('wizard-modal-title');
  const wizardModalClose = document.getElementById('wizard-modal-close');
  const wizardModalCancel = document.getElementById('wizard-modal-cancel');
  const wizardCatId = document.getElementById('wizard-cat-id');
  const wizardCatCode = document.getElementById('wizard-cat-code');
  const wizardCatName = document.getElementById('wizard-cat-name');
  const wizardCatDesc = document.getElementById('wizard-cat-desc');
  const wizardCatIcon = document.getElementById('wizard-cat-icon');
  const btnWizardAutofill = document.getElementById('btn-wizard-autofill');
  const btnWizardDelete = document.getElementById('btn-wizard-delete');

  // Wizard Questions Inputs
  const wizardQ1Text = document.getElementById('wizard-q1-text');
  const wizardQ1Meaning = document.getElementById('wizard-q1-meaning');
  const wizardQ2Text = document.getElementById('wizard-q2-text');
  const wizardQ2Meaning = document.getElementById('wizard-q2-meaning');
  const wizardQ3Text = document.getElementById('wizard-q3-text');
  const wizardQ3Meaning = document.getElementById('wizard-q3-meaning');
  const wizardQ4Text = document.getElementById('wizard-q4-text');
  const wizardQ4Meaning = document.getElementById('wizard-q4-meaning');
  const wizardQ5Text = document.getElementById('wizard-q5-text');
  const wizardQ5Meaning = document.getElementById('wizard-q5-meaning');

  // Wizard Types Inputs
  const wizardTypeSName = document.getElementById('wizard-type-s-name');
  const wizardTypeSMeaning = document.getElementById('wizard-type-s-meaning');
  const wizardTypeT1Name = document.getElementById('wizard-type-t1-name');
  const wizardTypeT1Meaning = document.getElementById('wizard-type-t1-meaning');
  const wizardTypeT1Mapped = document.getElementById('wizard-type-t1-mapped');
  const wizardTypeT2Name = document.getElementById('wizard-type-t2-name');
  const wizardTypeT2Meaning = document.getElementById('wizard-type-t2-meaning');
  const wizardTypeT2Mapped = document.getElementById('wizard-type-t2-mapped');
  const wizardTypeT3Name = document.getElementById('wizard-type-t3-name');
  const wizardTypeT3Meaning = document.getElementById('wizard-type-t3-meaning');
  const wizardTypeT3Mapped = document.getElementById('wizard-type-t3-mapped');
  const wizardTypeCName = document.getElementById('wizard-type-c-name');
  const wizardTypeCMeaning = document.getElementById('wizard-type-c-meaning');

  // Modal DOM (Type Edit)
  const typeEditModal = document.getElementById('type-edit-modal');
  const formEditType = document.getElementById('form-edit-type');
  const modalCatId = document.getElementById('modal-cat-id');
  const modalTypeCode = document.getElementById('modal-type-code');
  const modalInputCode = document.getElementById('modal-input-code');
  const modalInputName = document.getElementById('modal-input-name');
  const modalInputMeaning = document.getElementById('modal-input-meaning');
  const modalInputMappedQ = document.getElementById('modal-input-mapped-q');
  const modalInputCondition = document.getElementById('modal-input-condition');
  const modalTypeClose = document.getElementById('modal-type-close');
  const modalTypeCancel = document.getElementById('modal-type-cancel');

  // Modal DOM (Category Questions Edit)
  const categoryQuestionsEditModal = document.getElementById('category-questions-edit-modal');
  const formEditQuestions = document.getElementById('form-edit-questions');
  const modalQuestionsCatId = document.getElementById('modal-questions-cat-id');
  const modalQuestionsTitle = document.getElementById('modal-questions-title');
  const modalQuestionsFieldsContainer = document.getElementById('modal-questions-fields-container');
  const modalQuestionsClose = document.getElementById('modal-questions-close');
  const modalQuestionsCancel = document.getElementById('modal-questions-cancel');

  // Simulator DOM
  const simCategorySelect = document.getElementById('sim-category-select');
  const simUserName = document.getElementById('sim-user-name');
  const modeButtons = document.querySelectorAll('.mode-btn');
  const simQuestionsContainer = document.getElementById('sim-questions-container');
  const simTotalScore = document.getElementById('sim-total-score');
  const simCaseName = document.getElementById('sim-case-name');
  const simCaseRule = document.getElementById('sim-case-rule');
  const simCaseBadge = document.getElementById('sim-case-badge');
  const simMatchingBox = document.getElementById('sim-matching-box');
  const simMatchingBarsList = document.getElementById('sim-matching-bars-list');
  const simMockupHeader = document.getElementById('sim-mockup-header');
  const simMockupName = document.getElementById('sim-mockup-name');
  const simMockupMeaning = document.getElementById('sim-mockup-meaning');
  const simMockupIcon = document.getElementById('sim-mockup-icon');
  const simMockupTypeCodeBadge = document.getElementById('sim-mockup-typecode-badge');
  const simMockupCondition = document.getElementById('sim-mockup-condition');

  // Presets
  const presetAllN = document.getElementById('sim-preset-all-n');
  const presetT1 = document.getElementById('sim-preset-t1');
  const presetT2 = document.getElementById('sim-preset-t2');
  const presetT3 = document.getElementById('sim-preset-t3');
  const presetAllY = document.getElementById('sim-preset-all-y');

  // Tests & Audit DOM
  const btnRunTests = document.getElementById('btn-run-tests');
  const btnRunAudit = document.getElementById('btn-run-audit');
  const unitTestsTbody = document.getElementById('unit-tests-tbody');
  const testTotalCount = document.getElementById('test-total-count');
  const testPassCount = document.getElementById('test-pass-count');
  const testFailCount = document.getElementById('test-fail-count');
  const integrityIssuesContainer = document.getElementById('integrity-issues-container');

  // Export DOM
  const jsonExportCode = document.getElementById('json-export-code');
  const btnCopyJson = document.getElementById('btn-copy-json');
  const btnDownloadJson = document.getElementById('btn-download-json');
  const toastContainer = document.getElementById('toast-container');

  // -------------------------------------------------------------
  // Tab Navigation Handling
  // -------------------------------------------------------------
  const tabMeta = {
    overview: { title: '대시보드 개요', sub: '10개 건강·피부 카테고리와 50개 세부 진단 유형 현황' },
    rules: { title: '계산식 엔진 관리', sub: '점수 가중치, Case 분기 임계값 및 매칭 알고리즘 설정' },
    cms: { title: '카테고리 & 유형 CMS', sub: '10대 카테고리 및 50개 유형 세부 속성 및 심의 카피 관리' },
    simulator: { title: '실시간 진단 시뮬레이터', sub: '설문 응답별 점수 계산, Case 판별 및 유저 결과 카드 실시간 테스트' },
    tests: { title: '무결성 검증 & 테스트', sub: '자동화 단위 테스트 및 문항 매핑 정적 감사' },
    export: { title: 'JSON API 내보내기', sub: '백엔드 서비스 연동을 위한 규격화된 JSON 설정 데이터' }
  };

  function switchTab(tabId) {
    currentTab = tabId;
    navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.tab === tabId);
    });
    tabContents.forEach(content => {
      content.classList.toggle('active', content.id === `tab-${tabId}`);
    });

    if (tabMeta[tabId]) {
      pageTitle.textContent = tabMeta[tabId].title;
      pageSubtitle.textContent = tabMeta[tabId].sub;
    }

    if (tabId === 'overview') renderOverview();
    if (tabId === 'rules') renderRulesInputs();
    if (tabId === 'cms') renderCMS();
    if (tabId === 'simulator') renderSimulator();
    if (tabId === 'tests') { runTests(); runAudit(); }
    if (tabId === 'export') renderExportJson();
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => switchTab(item.dataset.tab));
  });

  btnQuickSim.addEventListener('click', () => switchTab('simulator'));
  btnGoCms.addEventListener('click', () => switchTab('cms'));

  // -------------------------------------------------------------
  // Theme Toggle (Dark/Light)
  // -------------------------------------------------------------
  const savedTheme = localStorage.getItem('kins_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeUI(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('kins_theme', newTheme);
    updateThemeUI(newTheme);
  });

  function updateThemeUI(theme) {
    if (theme === 'dark') {
      themeIcon.textContent = '☀️';
      themeText.textContent = '라이트 모드';
    } else {
      themeIcon.textContent = '🌙';
      themeText.textContent = '다크 모드';
    }
  }

  // -------------------------------------------------------------
  // Toast Helper
  // -------------------------------------------------------------
  function showToast(msg, icon = '✅') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> <span>${msg}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  // -------------------------------------------------------------
  // TAB 1: Overview Renderer
  // -------------------------------------------------------------
  function renderOverview() {
    let totalTypes = 0;
    categories.forEach(cat => totalTypes += cat.types.length);

    kpiCategories.textContent = `${categories.length}개`;
    kpiTypes.textContent = `${totalTypes}개`;
    if (sidebarTotalTypes) sidebarTotalTypes.textContent = totalTypes;

    overviewTbody.innerHTML = '';
    categories.forEach((cat) => {
      const sType = cat.types.find(t => t.typeCode === 'S') || { name: '-' };
      const t1Type = cat.types.find(t => t.typeCode === 'T1') || { name: '-', mappedQuestions: [] };
      const t2Type = cat.types.find(t => t.typeCode === 'T2') || { name: '-', mappedQuestions: [] };
      const t3Type = cat.types.find(t => t.typeCode === 'T3') || { name: '-', mappedQuestions: [] };
      const cType = cat.types.find(t => t.typeCode === 'C') || { name: '-' };

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong style="color: var(--brand-text);">${cat.code}</strong></td>
        <td><strong>${cat.name}</strong></td>
        <td><span class="badge badge-stable">${sType.name}</span></td>
        <td>
          <span class="badge" style="background: var(--color-matching-t1-bg); color: var(--color-matching-t1); border: 1px solid #C7D2FE;">
            ${t1Type.name} <small style="opacity:0.8;">(${t1Type.mappedQuestions.map(q => 'Q'+q).join(',') || '-'})</small>
          </span>
        </td>
        <td>
          <span class="badge" style="background: var(--color-matching-t2-bg); color: var(--color-matching-t2); border: 1px solid #FDE68A;">
            ${t2Type.name} <small style="opacity:0.8;">(${t2Type.mappedQuestions.map(q => 'Q'+q).join(',') || '-'})</small>
          </span>
        </td>
        <td>
          <span class="badge" style="background: var(--color-matching-t3-bg); color: var(--color-matching-t3); border: 1px solid #A5F3FC;">
            ${t3Type.name} <small style="opacity:0.8;">(${t3Type.mappedQuestions.map(q => 'Q'+q).join(',') || '-'})</small>
          </span>
        </td>
        <td><span class="badge badge-complex">${cType.name}</span></td>
        <td style="text-align: center;">
          <button class="btn btn-outline btn-sm quick-test-btn" data-cat-id="${cat.id}">테스트</button>
        </td>
      `;
      overviewTbody.appendChild(tr);
    });

    document.querySelectorAll('.quick-test-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const catId = parseInt(e.target.dataset.catId);
        simState.categoryId = catId;
        switchTab('simulator');
      });
    });
  }

  // -------------------------------------------------------------
  // TAB 2: Rules Config Renderer & Saver
  // -------------------------------------------------------------
  function renderRulesInputs() {
    ruleTwoY.value = rules.twoScale.Y;
    ruleTwoN.value = rules.twoScale.N;
    ruleFiveDaily.value = rules.fiveScale.daily;
    ruleFiveOften.value = rules.fiveScale.often;
    ruleFiveNormal.value = rules.fiveScale.normal;
    ruleFiveRarely.value = rules.fiveScale.rarely;
    ruleFiveNever.value = rules.fiveScale.never;
    ruleThreshA.value = rules.thresholds.caseA;
    ruleThreshC.value = rules.thresholds.caseC;
    updateThreshBLabel();
    ruleTiebreak.value = rules.tieBreakStrategy || 'priority';
    ruleHeaderTemplate.value = rules.headerTemplate;
    updatePipelineDiagram();
  }

  function updateThreshBLabel() {
    const a = parseInt(ruleThreshA.value) || -3;
    const c = parseInt(ruleThreshC.value) || 7;
    ruleThreshBLabel.value = `${a + 1}점 ~ ${c - 1}점`;
    updatePipelineDiagram();
  }

  function updatePipelineDiagram() {
    const a = parseInt(ruleThreshA?.value) || -3;
    const c = parseInt(ruleThreshC?.value) || 7;
    const flowA = document.getElementById('flow-case-a-thresh');
    const flowB = document.getElementById('flow-case-b-thresh');
    const flowC = document.getElementById('flow-case-c-thresh');
    const flowTie = document.getElementById('flow-tiebreak-rule');
    const flowTpl = document.getElementById('flow-template-preview');

    if (flowA) flowA.textContent = `총점 ≤ ${a}점`;
    if (flowB) flowB.textContent = `${a + 1}점 ~ ${c - 1}점`;
    if (flowC) flowC.textContent = `총점 ≥ ${c}점`;
    if (flowTie) flowTie.textContent = ruleTiebreak?.value === 'highest_single' ? '단일 최고 문항 점수 우선' : 'T1 > T2 > T3 우선순위';
    if (flowTpl && ruleHeaderTemplate) flowTpl.textContent = `"${ruleHeaderTemplate.value}"`;
  }

  ruleThreshA.addEventListener('input', updateThreshBLabel);
  ruleThreshC.addEventListener('input', updateThreshBLabel);
  ruleTiebreak.addEventListener('change', updatePipelineDiagram);
  ruleHeaderTemplate.addEventListener('input', updatePipelineDiagram);

  btnSaveRules.addEventListener('click', () => {
    rules.twoScale.Y = parseInt(ruleTwoY.value) || 3;
    rules.twoScale.N = parseInt(ruleTwoN.value) || -1;
    rules.fiveScale.daily = parseInt(ruleFiveDaily.value) || 3;
    rules.fiveScale.often = parseInt(ruleFiveOften.value) || 2;
    rules.fiveScale.normal = parseInt(ruleFiveNormal.value) || 1;
    rules.fiveScale.rarely = parseInt(ruleFiveRarely.value) || 0;
    rules.fiveScale.never = parseInt(ruleFiveNever.value) || -1;
    rules.thresholds.caseA = parseInt(ruleThreshA.value) || -3;
    rules.thresholds.caseC = parseInt(ruleThreshC.value) || 7;
    rules.thresholds.caseBMin = rules.thresholds.caseA + 1;
    rules.thresholds.caseBMax = rules.thresholds.caseC - 1;
    rules.tieBreakStrategy = ruleTiebreak.value;
    rules.headerTemplate = ruleHeaderTemplate.value.trim() || "[이름]님, 당신의 신호는 [type] 쪽에 가까워요";

    localStorage.setItem('kins_rules', JSON.stringify(rules));
    showToast('계산식 규칙이 성공적으로 저장되었습니다!');
    updatePipelineDiagram();
    renderSimulator();
  });

  // -------------------------------------------------------------
  // TAB 3: Category & Type CMS
  // -------------------------------------------------------------
  function renderCMS() {
    const query = (cmsSearchInput.value || '').trim().toLowerCase();
    cmsCategoryList.innerHTML = '';

    categories.forEach((cat) => {
      // Filter logic
      const matchesCat = cat.name.toLowerCase().includes(query) || cat.code.includes(query) || cat.desc.toLowerCase().includes(query);
      const matchesType = cat.types.some(t => t.name.toLowerCase().includes(query) || t.meaning.toLowerCase().includes(query));
      
      if (query && !matchesCat && !matchesType) return;

      const itemDiv = document.createElement('div');
      itemDiv.className = 'category-accordion-item open';
      itemDiv.dataset.catId = cat.id;

      let typesHtml = '';
      cat.types.forEach(t => {
        let badgeClass = 'badge-matching';
        if (t.typeCode === 'S') badgeClass = 'badge-stable';
        if (t.typeCode === 'C') badgeClass = 'badge-complex';

        const qBadges = (t.mappedQuestions || []).map(q => `<span class="badge" style="background: var(--brand-subtle); color: var(--brand-text); padding: 1px 5px; font-size: 10px;">Q${q}</span>`).join(' ') || '<span style="font-size:11px; color:var(--text-tertiary);">-</span>';

        typesHtml += `
          <div class="type-card-item">
            <div class="type-card-top">
              <span class="badge ${badgeClass}">${t.typeCode} · ${t.categoryClass.toUpperCase()}</span>
              <button class="btn btn-outline btn-sm btn-edit-type" data-cat-id="${cat.id}" data-type-code="${t.typeCode}">수정</button>
            </div>
            <div class="type-card-title">${t.name}</div>
            <div class="type-card-meaning"><strong>의미:</strong> ${t.meaning}</div>
            <div style="font-size: 12px; margin-bottom: 8px;"><strong>매핑 문항:</strong> ${qBadges}</div>
            <div class="type-card-condition" style="margin-bottom: 0;">${t.condition}</div>
          </div>
        `;
      });

      let questionsSummaryHtml = cat.questions.map(q => `
        <div style="font-size: 12px; padding: 4px 8px; background: var(--bg-surface); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); margin-bottom: 4px; display: flex; gap: 8px;">
          <strong style="color: var(--brand-primary);">${q.label}</strong>
          <span style="flex:1; color: var(--text-primary);">${q.text}</span>
          <span style="color: var(--text-tertiary);">(${q.meaning})</span>
        </div>
      `).join('');

      itemDiv.innerHTML = `
        <div class="category-accordion-header">
          <div class="cat-header-title">
            <div class="cat-num-badge">${cat.code}</div>
            <div class="cat-title-text">
              <h4>${cat.name}</h4>
              <p>${cat.desc}</p>
            </div>
          </div>
          <div class="cat-header-meta">
            <button class="btn btn-outline btn-sm btn-edit-category-full" data-cat-id="${cat.id}" style="font-size: 11px; padding: 3px 8px;">⚙️ 카테고리 설정</button>
            <span class="badge badge-info">${cat.types.length}개 유형</span>
            <span class="acc-toggle-icon" style="font-size: 12px;">▼</span>
          </div>
        </div>
        <div class="category-accordion-body">
          <div style="margin-bottom: 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
              <h5 style="font-size: 13px; font-weight: 700;">📋 카테고리 설문 문항 (Q1 ~ Q5)</h5>
              <button class="btn btn-outline btn-sm btn-edit-questions" data-cat-id="${cat.id}">✏️ 문항 수정</button>
            </div>
            ${questionsSummaryHtml}
          </div>
          <h5 style="font-size: 13px; font-weight: 700;">🎯 5개 세부 진단 유형 정의</h5>
          <div class="types-subgrid">
            ${typesHtml}
          </div>
        </div>
      `;

      cmsCategoryList.appendChild(itemDiv);
    });

    // Accordion click handlers
    document.querySelectorAll('.category-accordion-header').forEach(header => {
      header.addEventListener('click', (e) => {
        if (e.target.closest('.btn-edit-type') || e.target.closest('.btn-edit-questions') || e.target.closest('.btn-edit-category-full')) return;
        const parent = header.closest('.category-accordion-item');
        parent.classList.toggle('open');
        const icon = parent.querySelector('.acc-toggle-icon');
        icon.textContent = parent.classList.contains('open') ? '▼' : '▶';
      });
    });

    // Edit Category Full Setup click handlers
    document.querySelectorAll('.btn-edit-category-full').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const catId = parseInt(btn.dataset.catId);
        openCategoryWizardModal('edit', catId);
      });
    });

    // Edit Type click handlers
    document.querySelectorAll('.btn-edit-type').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const catId = parseInt(btn.dataset.catId);
        const typeCode = btn.dataset.typeCode;
        openEditTypeModal(catId, typeCode);
      });
    });

    // Edit Questions click handlers
    document.querySelectorAll('.btn-edit-questions').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const catId = parseInt(btn.dataset.catId);
        openEditQuestionsModal(catId);
      });
    });
  }

  cmsSearchInput.addEventListener('input', renderCMS);

  btnCollapseAll.addEventListener('click', () => {
    document.querySelectorAll('.category-accordion-item').forEach(item => {
      item.classList.remove('open');
      const icon = item.querySelector('.acc-toggle-icon');
      if (icon) icon.textContent = '▶';
    });
  });

  btnExpandAll.addEventListener('click', () => {
    document.querySelectorAll('.category-accordion-item').forEach(item => {
      item.classList.add('open');
      const icon = item.querySelector('.acc-toggle-icon');
      if (icon) icon.textContent = '▼';
    });
  });

  // -------------------------------------------------------------
  // Edit Type Modal Handling
  // -------------------------------------------------------------
  function openEditTypeModal(catId, typeCode) {
    const cat = categories.find(c => c.id === catId);
    if (!cat) return;
    const typeObj = cat.types.find(t => t.typeCode === typeCode);
    if (!typeObj) return;

    modalCatId.value = catId;
    modalTypeCode.value = typeCode;
    modalInputCode.value = `${cat.name} (${cat.code}) - ${typeObj.typeCode}`;
    modalInputName.value = typeObj.name;
    modalInputMeaning.value = typeObj.meaning;
    modalInputMappedQ.value = (typeObj.mappedQuestions || []).join(', ');
    modalInputCondition.value = typeObj.condition || '';

    typeEditModal.classList.add('show');
  }

  function closeEditTypeModal() {
    typeEditModal.classList.remove('show');
  }

  modalTypeClose.addEventListener('click', closeEditTypeModal);
  modalTypeCancel.addEventListener('click', closeEditTypeModal);
  typeEditModal.addEventListener('click', (e) => {
    if (e.target === typeEditModal) closeEditTypeModal();
  });

  formEditType.addEventListener('submit', (e) => {
    e.preventDefault();
    const catId = parseInt(modalCatId.value);
    const typeCode = modalTypeCode.value;

    const cat = categories.find(c => c.id === catId);
    if (!cat) return;
    const typeObj = cat.types.find(t => t.typeCode === typeCode);
    if (!typeObj) return;

    typeObj.name = modalInputName.value.trim();
    typeObj.meaning = modalInputMeaning.value.trim();
    
    // Parse mapped questions (e.g. "2, 4" -> [2, 4])
    const mappedRaw = modalInputMappedQ.value.trim();
    if (mappedRaw && mappedRaw !== '-') {
      typeObj.mappedQuestions = mappedRaw.split(',')
        .map(s => parseInt(s.replace(/[^0-9]/g, '')))
        .filter(n => !isNaN(n) && n >= 1 && n <= 5);
    } else {
      typeObj.mappedQuestions = [];
    }

    typeObj.condition = modalInputCondition.value.trim();

    localStorage.setItem('kins_categories', JSON.stringify(categories));
    closeEditTypeModal();
    renderCMS();
    renderOverview();
    showToast(`'${typeObj.name}' 유형 정보가 수정되었습니다!`);
  });

  // -------------------------------------------------------------
  // Edit Category Questions Modal Handling (Q1 ~ Q5)
  // -------------------------------------------------------------
  function openEditQuestionsModal(catId) {
    const cat = categories.find(c => c.id === catId);
    if (!cat) return;

    modalQuestionsCatId.value = catId;
    modalQuestionsTitle.textContent = `[${cat.code} ${cat.name}] 설문 문항(Q1~Q5) 수정`;

    modalQuestionsFieldsContainer.innerHTML = '';
    cat.questions.forEach((q) => {
      const qBox = document.createElement('div');
      qBox.style.cssText = 'background: var(--bg-surface-secondary); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);';
      qBox.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
          <strong style="color: var(--brand-primary); font-size: 13px;">${q.label} 문항 (ID: ${q.id})</strong>
        </div>
        <div class="form-group" style="margin-bottom: 8px;">
          <label style="font-size: 11px; margin-bottom: 3px;">질문 내용 (Question Text)</label>
          <input type="text" class="form-control input-q-text" data-qid="${q.id}" value="${q.text}" required>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label style="font-size: 11px; margin-bottom: 3px;">측정 지표 / 의미 (Meaning)</label>
          <input type="text" class="form-control input-q-meaning" data-qid="${q.id}" value="${q.meaning}" required>
        </div>
      `;
      modalQuestionsFieldsContainer.appendChild(qBox);
    });

    categoryQuestionsEditModal.classList.add('show');
  }

  function closeEditQuestionsModal() {
    categoryQuestionsEditModal.classList.remove('show');
  }

  modalQuestionsClose.addEventListener('click', closeEditQuestionsModal);
  modalQuestionsCancel.addEventListener('click', closeEditQuestionsModal);
  categoryQuestionsEditModal.addEventListener('click', (e) => {
    if (e.target === categoryQuestionsEditModal) closeEditQuestionsModal();
  });

  formEditQuestions.addEventListener('submit', (e) => {
    e.preventDefault();
    const catId = parseInt(modalQuestionsCatId.value);
    const cat = categories.find(c => c.id === catId);
    if (!cat) return;

    const textInputs = modalQuestionsFieldsContainer.querySelectorAll('.input-q-text');
    const meaningInputs = modalQuestionsFieldsContainer.querySelectorAll('.input-q-meaning');

    textInputs.forEach(input => {
      const qId = parseInt(input.dataset.qid);
      const qObj = cat.questions.find(q => q.id === qId);
      if (qObj) qObj.text = input.value.trim();
    });

    meaningInputs.forEach(input => {
      const qId = parseInt(input.dataset.qid);
      const qObj = cat.questions.find(q => q.id === qId);
      if (qObj) qObj.meaning = input.value.trim();
    });

    localStorage.setItem('kins_categories', JSON.stringify(categories));
    closeEditQuestionsModal();
    renderCMS();
    if (simState.categoryId === catId) {
      renderSimulatorQuestions();
      recalculateSimulator();
    }
    showToast(`'${cat.name}' 카테고리의 설문 문항(Q1~Q5)이 성공적으로 수정되었습니다!`);
  });

  // -------------------------------------------------------------
  // Category Wizard Modal (Create & Full-Edit)
  // -------------------------------------------------------------
  function switchWizardTab(sectionId) {
    document.querySelectorAll('.wizard-nav-tab').forEach(tab => {
      if (tab.dataset.wizardSection === sectionId) {
        tab.classList.add('active');
        tab.classList.remove('btn-outline');
      } else {
        tab.classList.remove('active');
        tab.classList.add('btn-outline');
      }
    });

    document.querySelectorAll('.wizard-section').forEach(sec => {
      sec.style.display = sec.id === sectionId ? 'block' : 'none';
    });
  }

  document.querySelectorAll('.wizard-nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchWizardTab(tab.dataset.wizardSection);
    });
  });

  document.querySelectorAll('.icon-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      wizardCatIcon.value = btn.textContent.trim();
    });
  });

  function openCategoryWizardModal(mode, catId = null) {
    switchWizardTab('sec-basic');

    if (mode === 'create') {
      wizardCatId.value = '';
      wizardModalTitle.textContent = '카테고리 신규 추가 및 초기 셋팅 마법사';
      btnWizardDelete.style.display = 'none';

      // Auto next code
      const highestNum = categories.reduce((max, c) => {
        const n = parseInt(c.code);
        return !isNaN(n) && n > max ? n : max;
      }, 0);
      wizardCatCode.value = String(highestNum + 1).padStart(2, '0');
      wizardCatName.value = '';
      wizardCatDesc.value = '';
      wizardCatIcon.value = '✨';

      // Empty / default questions
      wizardQ1Text.value = '';
      wizardQ1Meaning.value = '';
      wizardQ2Text.value = '';
      wizardQ2Meaning.value = '';
      wizardQ3Text.value = '';
      wizardQ3Meaning.value = '';
      wizardQ4Text.value = '';
      wizardQ4Meaning.value = '';
      wizardQ5Text.value = '';
      wizardQ5Meaning.value = '';

      // Default types
      wizardTypeSName.value = '';
      wizardTypeSMeaning.value = '신호 없음';
      wizardTypeT1Name.value = '';
      wizardTypeT1Meaning.value = '';
      wizardTypeT1Mapped.value = '1';
      wizardTypeT2Name.value = '';
      wizardTypeT2Meaning.value = '';
      wizardTypeT2Mapped.value = '2, 4';
      wizardTypeT3Name.value = '';
      wizardTypeT3Meaning.value = '';
      wizardTypeT3Mapped.value = '3, 5';
      wizardTypeCName.value = '';
      wizardTypeCMeaning.value = '다중 복합 신호';

    } else if (mode === 'edit') {
      const cat = categories.find(c => c.id === catId);
      if (!cat) return;

      wizardCatId.value = cat.id;
      wizardModalTitle.textContent = `[${cat.code} ${cat.name}] 카테고리 전체 설정 수정`;
      btnWizardDelete.style.display = 'inline-flex';

      wizardCatCode.value = cat.code;
      wizardCatName.value = cat.name;
      wizardCatDesc.value = cat.desc;
      wizardCatIcon.value = cat.icon || '✨';

      // Questions
      const q1 = cat.questions.find(q => q.id === 1) || { text: '', meaning: '' };
      const q2 = cat.questions.find(q => q.id === 2) || { text: '', meaning: '' };
      const q3 = cat.questions.find(q => q.id === 3) || { text: '', meaning: '' };
      const q4 = cat.questions.find(q => q.id === 4) || { text: '', meaning: '' };
      const q5 = cat.questions.find(q => q.id === 5) || { text: '', meaning: '' };

      wizardQ1Text.value = q1.text;
      wizardQ1Meaning.value = q1.meaning;
      wizardQ2Text.value = q2.text;
      wizardQ2Meaning.value = q2.meaning;
      wizardQ3Text.value = q3.text;
      wizardQ3Meaning.value = q3.meaning;
      wizardQ4Text.value = q4.text;
      wizardQ4Meaning.value = q4.meaning;
      wizardQ5Text.value = q5.text;
      wizardQ5Meaning.value = q5.meaning;

      // Types
      const s = cat.types.find(t => t.typeCode === 'S') || { name: '', meaning: '신호 없음' };
      const t1 = cat.types.find(t => t.typeCode === 'T1') || { name: '', meaning: '', mappedQuestions: [1] };
      const t2 = cat.types.find(t => t.typeCode === 'T2') || { name: '', meaning: '', mappedQuestions: [2, 4] };
      const t3 = cat.types.find(t => t.typeCode === 'T3') || { name: '', meaning: '', mappedQuestions: [3, 5] };
      const c = cat.types.find(t => t.typeCode === 'C') || { name: '', meaning: '다중 복합 신호' };

      wizardTypeSName.value = s.name;
      wizardTypeSMeaning.value = s.meaning;
      wizardTypeT1Name.value = t1.name;
      wizardTypeT1Meaning.value = t1.meaning;
      wizardTypeT1Mapped.value = (t1.mappedQuestions || [1]).join(', ');
      wizardTypeT2Name.value = t2.name;
      wizardTypeT2Meaning.value = t2.meaning;
      wizardTypeT2Mapped.value = (t2.mappedQuestions || [2, 4]).join(', ');
      wizardTypeT3Name.value = t3.name;
      wizardTypeT3Meaning.value = t3.meaning;
      wizardTypeT3Mapped.value = (t3.mappedQuestions || [3, 5]).join(', ');
      wizardTypeCName.value = c.name;
      wizardTypeCMeaning.value = c.meaning;
    }

    categoryWizardModal.classList.add('show');
  }

  function closeCategoryWizardModal() {
    categoryWizardModal.classList.remove('show');
  }

  if (btnAddCategory) {
    btnAddCategory.addEventListener('click', () => openCategoryWizardModal('create'));
  }
  if (wizardModalClose) wizardModalClose.addEventListener('click', closeCategoryWizardModal);
  if (wizardModalCancel) wizardModalCancel.addEventListener('click', closeCategoryWizardModal);
  if (categoryWizardModal) {
    categoryWizardModal.addEventListener('click', (e) => {
      if (e.target === categoryWizardModal) closeCategoryWizardModal();
    });
  }

  // Autofill Demo Template
  if (btnWizardAutofill) {
    btnWizardAutofill.addEventListener('click', () => {
      wizardCatName.value = '소화/위장';
      wizardCatDesc.value = '식후 속쓰림, 복부 팽만, 잦은 트림 및 장내 민감 복합 신호 진단';
      wizardCatIcon.value = '🥗';

      wizardQ1Text.value = '식후 속쓰림이나 위산 역류 증상을 자주 느끼나요?';
      wizardQ1Meaning.value = '위산·속쓰림';
      wizardQ2Text.value = '식사 후 복부 팽만감이나 가스가 자주 차서 답답한가요?';
      wizardQ2Meaning.value = '가스·팽만감';
      wizardQ3Text.value = '배변 활동이 불규칙하거나 장이 예민하여 복통이 있나요?';
      wizardQ3Meaning.value = '장 민감도';
      wizardQ4Text.value = '잦은 트림이나 헛구역질, 소화불량이 자주 반복되나요?';
      wizardQ4Meaning.value = '상복부 부담';
      wizardQ5Text.value = '찬 음식이나 자극적인 음식 섭취 시 장 트러블이 쉽게 생기나요?';
      wizardQ5Meaning.value = '소화 저항력';

      wizardTypeSName.value = '위장 안정형';
      wizardTypeSMeaning.value = '신호 없음';
      wizardTypeT1Name.value = '위산과다형';
      wizardTypeT1Meaning.value = '상복부 쓰림';
      wizardTypeT1Mapped.value = '1';
      wizardTypeT2Name.value = '가스팽만형';
      wizardTypeT2Meaning.value = '복부 팽만';
      wizardTypeT2Mapped.value = '2, 4';
      wizardTypeT3Name.value = '장민감성형';
      wizardTypeT3Meaning.value = '장내 민감 반응';
      wizardTypeT3Mapped.value = '3, 5';
      wizardTypeCName.value = '복합위장형';
      wizardTypeCMeaning.value = '다중 복합 신호';

      showToast('예시 소화/위장 템플릿이 자동으로 채워졌습니다!');
    });
  }

  // Delete Category
  if (btnWizardDelete) {
    btnWizardDelete.addEventListener('click', () => {
      const catId = parseInt(wizardCatId.value);
      if (!catId) return;

      if (categories.length <= 1) {
        alert('최소 1개 이상의 카테고리가 유지되어야 합니다.');
        return;
      }

      const cat = categories.find(c => c.id === catId);
      const catName = cat ? cat.name : '해당 카테고리';

      if (!confirm(`정말로 [${catName}] 카테고리를 완전히 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`)) {
        return;
      }

      categories = categories.filter(c => c.id !== catId);
      if (simState.categoryId === catId) {
        simState.categoryId = categories[0].id;
      }

      localStorage.setItem('kins_categories', JSON.stringify(categories));
      closeCategoryWizardModal();
      renderCMS();
      renderOverview();
      populateSimulatorCategoryDropdown();
      renderSimulatorQuestions();
      recalculateSimulator();
      showToast(`'${catName}' 카테고리가 성공적으로 삭제되었습니다.`);
    });
  }

  // Submit Category Wizard (Create or Edit)
  if (formCategoryWizard) {
    formCategoryWizard.addEventListener('submit', (e) => {
      e.preventDefault();

      const catId = wizardCatId.value ? parseInt(wizardCatId.value) : null;
      const code = wizardCatCode.value.trim();
      const name = wizardCatName.value.trim();
      const desc = wizardCatDesc.value.trim();
      const icon = wizardCatIcon.value.trim() || '✨';

      const parseMapped = (str) => {
        if (!str || str === '-') return [];
        return str.split(',')
          .map(s => parseInt(s.replace(/[^0-9]/g, '')))
          .filter(n => !isNaN(n) && n >= 1 && n <= 5);
      };

      const questions = [
        { id: 1, label: 'Q1', text: wizardQ1Text.value.trim(), meaning: wizardQ1Meaning.value.trim() },
        { id: 2, label: 'Q2', text: wizardQ2Text.value.trim(), meaning: wizardQ2Meaning.value.trim() },
        { id: 3, label: 'Q3', text: wizardQ3Text.value.trim(), meaning: wizardQ3Meaning.value.trim() },
        { id: 4, label: 'Q4', text: wizardQ4Text.value.trim(), meaning: wizardQ4Meaning.value.trim() },
        { id: 5, label: 'Q5', text: wizardQ5Text.value.trim(), meaning: wizardQ5Meaning.value.trim() }
      ];

      const t1Mapped = parseMapped(wizardTypeT1Mapped.value);
      const t2Mapped = parseMapped(wizardTypeT2Mapped.value);
      const t3Mapped = parseMapped(wizardTypeT3Mapped.value);

      const types = [
        {
          typeCode: 'S',
          name: wizardTypeSName.value.trim() || `${name} 안정형`,
          categoryClass: 'stable',
          mappedQuestions: [],
          meaning: wizardTypeSMeaning.value.trim() || '신호 없음',
          condition: `총점 ≤ ${rules.thresholds.caseA} (모든 문항 N에 가까움)`,
          color: '#10B981'
        },
        {
          typeCode: 'T1',
          name: wizardTypeT1Name.value.trim() || '유형1',
          categoryClass: 'matching',
          mappedQuestions: t1Mapped.length ? t1Mapped : [1],
          meaning: wizardTypeT1Meaning.value.trim() || '지표 1',
          condition: `총점 ${rules.thresholds.caseBMin} ~ +${rules.thresholds.caseBMax} + ${t1Mapped.map(q=>'Q'+q).join(',')} 매칭 점수 최대`,
          color: '#6366F1'
        },
        {
          typeCode: 'T2',
          name: wizardTypeT2Name.value.trim() || '유형2',
          categoryClass: 'matching',
          mappedQuestions: t2Mapped.length ? t2Mapped : [2, 4],
          meaning: wizardTypeT2Meaning.value.trim() || '지표 2',
          condition: `총점 ${rules.thresholds.caseBMin} ~ +${rules.thresholds.caseBMax} + ${t2Mapped.map(q=>'Q'+q).join(',')} 매칭 점수 최대`,
          color: '#F59E0B'
        },
        {
          typeCode: 'T3',
          name: wizardTypeT3Name.value.trim() || '유형3',
          categoryClass: 'matching',
          mappedQuestions: t3Mapped.length ? t3Mapped : [3, 5],
          meaning: wizardTypeT3Meaning.value.trim() || '지표 3',
          condition: `총점 ${rules.thresholds.caseBMin} ~ +${rules.thresholds.caseBMax} + ${t3Mapped.map(q=>'Q'+q).join(',')} 매칭 점수 최대`,
          color: '#06B6D4'
        },
        {
          typeCode: 'C',
          name: wizardTypeCName.value.trim() || `복합${name}형`,
          categoryClass: 'complex',
          mappedQuestions: [],
          meaning: wizardTypeCMeaning.value.trim() || '다중 복합 신호',
          condition: `총점 ≥ +${rules.thresholds.caseC} (3개 문항 이상 Y 수준의 신호)`,
          color: '#F43F5E'
        }
      ];

      if (catId) {
        // Edit existing
        const existingCat = categories.find(c => c.id === catId);
        if (existingCat) {
          existingCat.code = code;
          existingCat.name = name;
          existingCat.desc = desc;
          existingCat.icon = icon;
          existingCat.questions = questions;
          existingCat.types = types;
          showToast(`'${name}' 카테고리 전체 설정이 성공적으로 수정되었습니다!`);
        }
      } else {
        // Create new
        const newCat = {
          id: Date.now(),
          code: code,
          name: name,
          desc: desc,
          icon: icon,
          questions: questions,
          types: types
        };
        categories.push(newCat);
        showToast(`새로운 '${name}' 카테고리가 성공적으로 등록되었습니다!`);
      }

      localStorage.setItem('kins_categories', JSON.stringify(categories));
      closeCategoryWizardModal();
      renderCMS();
      renderOverview();
      populateSimulatorCategoryDropdown();
      if (!catId) {
        simState.categoryId = categories[categories.length - 1].id;
      }
      renderSimulatorQuestions();
      recalculateSimulator();
    });
  }

  // -------------------------------------------------------------
  // TAB 4: Interactive Diagnosis Simulator
  // -------------------------------------------------------------
  function populateSimulatorCategoryDropdown() {
    simCategorySelect.innerHTML = '';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat.id;
      opt.textContent = `${cat.code} ${cat.name}`;
      if (cat.id === simState.categoryId) opt.selected = true;
      simCategorySelect.appendChild(opt);
    });
  }

  simCategorySelect.addEventListener('change', (e) => {
    simState.categoryId = parseInt(e.target.value);
    // Reset answers for clean simulation
    resetAnswersToDefault();
    renderSimulatorQuestions();
    recalculateSimulator();
  });

  simUserName.addEventListener('input', (e) => {
    simState.userName = e.target.value;
    recalculateSimulator();
  });

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      simState.mode = btn.dataset.simMode;
      resetAnswersToDefault();
      renderSimulatorQuestions();
      recalculateSimulator();
    });
  });

  function resetAnswersToDefault() {
    if (simState.mode === 'twoScale') {
      simState.answers = { 1: 'N', 2: 'N', 3: 'N', 4: 'N', 5: 'N' };
    } else {
      simState.answers = { 1: 'never', 2: 'never', 3: 'never', 4: 'never', 5: 'never' };
    }
  }

  function renderSimulator() {
    populateSimulatorCategoryDropdown();
    renderSimulatorQuestions();
    recalculateSimulator();
  }

  function renderSimulatorQuestions() {
    const cat = categories.find(c => c.id === simState.categoryId) || categories[0];
    simQuestionsContainer.innerHTML = '';

    cat.questions.forEach(q => {
      const qDiv = document.createElement('div');
      qDiv.className = 'sim-q-item';

      let choicesHtml = '';
      if (simState.mode === 'twoScale') {
        const cur = simState.answers[q.id] || 'N';
        choicesHtml = `
          <div class="choice-pill-group">
            <button type="button" class="choice-pill ${cur === 'Y' ? 'selected-yes' : ''}" data-qid="${q.id}" data-val="Y">
              Y (+3점)
            </button>
            <button type="button" class="choice-pill ${cur === 'N' ? 'selected-no' : ''}" data-qid="${q.id}" data-val="N">
              N (-1점)
            </button>
          </div>
        `;
      } else {
        const cur = simState.answers[q.id] || 'never';
        choicesHtml = `
          <div class="choice-pill-group">
            <button type="button" class="choice-pill ${cur === 'daily' ? 'selected-5scale selected-daily' : ''}" data-qid="${q.id}" data-val="daily">매일 (+3)</button>
            <button type="button" class="choice-pill ${cur === 'often' ? 'selected-5scale selected-often' : ''}" data-qid="${q.id}" data-val="often">자주 (+2)</button>
            <button type="button" class="choice-pill ${cur === 'normal' ? 'selected-5scale selected-normal' : ''}" data-qid="${q.id}" data-val="normal">보통 (+1)</button>
            <button type="button" class="choice-pill ${cur === 'rarely' ? 'selected-5scale selected-rarely' : ''}" data-qid="${q.id}" data-val="rarely">가끔 (0)</button>
            <button type="button" class="choice-pill ${cur === 'never' ? 'selected-5scale selected-never' : ''}" data-qid="${q.id}" data-val="never">전혀 (-1)</button>
          </div>
        `;
      }

      qDiv.innerHTML = `
        <div class="sim-q-header">
          <span class="sim-q-label">${q.label}</span>
          <div style="flex:1;">
            <div class="sim-q-text">${q.text}</div>
            <div class="sim-q-meaning">측정 지표: ${q.meaning}</div>
          </div>
        </div>
        ${choicesHtml}
      `;

      simQuestionsContainer.appendChild(qDiv);
    });

    // Choice pill event listeners
    simQuestionsContainer.querySelectorAll('.choice-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const qId = parseInt(pill.dataset.qid);
        const val = pill.dataset.val;
        simState.answers[qId] = val;
        renderSimulatorQuestions();
        recalculateSimulator();
      });
    });
  }

  function recalculateSimulator() {
    const cat = categories.find(c => c.id === simState.categoryId) || categories[0];
    const evalResult = window.KinsEngine.evaluateDiagnosis(
      cat,
      simState.answers,
      rules,
      simState.mode,
      simState.userName
    );

    // Update Live Score & Case Badge
    const scorePrefix = evalResult.totalScore > 0 ? `+${evalResult.totalScore}` : evalResult.totalScore;
    simTotalScore.textContent = `${scorePrefix}점`;

    if (evalResult.caseType === 'A') {
      simTotalScore.style.color = '#10B981';
      simCaseBadge.innerHTML = '<span class="badge badge-stable" style="font-size: 13px; padding: 4px 10px;">Case A · 안정형 (S)</span>';
      simCaseName.textContent = 'Case A (안정형 S)';
      simCaseRule.textContent = `기준: 총점 ≤ ${rules.thresholds.caseA}점`;
      simMatchingBox.style.display = 'none';
    } else if (evalResult.caseType === 'C') {
      simTotalScore.style.color = '#F43F5E';
      simCaseBadge.innerHTML = '<span class="badge badge-complex" style="font-size: 13px; padding: 4px 10px;">Case C · 종합형 (C)</span>';
      simCaseName.textContent = 'Case C (종합형 C)';
      simCaseRule.textContent = `기준: 총점 ≥ ${rules.thresholds.caseC}점`;
      simMatchingBox.style.display = 'none';
    } else {
      simTotalScore.style.color = '#F59E0B';
      simCaseBadge.innerHTML = '<span class="badge badge-matching" style="font-size: 13px; padding: 4px 10px;">Case B · 매칭형 (T1/T2/T3)</span>';
      simCaseName.textContent = 'Case B (매칭형 T)';
      simCaseRule.textContent = `기준: ${rules.thresholds.caseBMin}점 ~ ${rules.thresholds.caseBMax}점`;
      simMatchingBox.style.display = 'block';

      // Render Matching Rates
      simMatchingBarsList.innerHTML = '';
      evalResult.matchingDetails.forEach(detail => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'matching-rate-item';

        const isWinner = detail.isWinner;
        const winnerBadge = isWinner ? '<span class="badge badge-matching" style="font-size: 10px;">👑 1위 최고 매칭</span>' : '';
        const winnerBorder = isWinner ? 'border: 2px solid var(--color-matching); padding: 8px; border-radius: var(--radius-md); background: var(--bg-surface);' : '';

        itemDiv.innerHTML = `
          <div style="${winnerBorder}">
            <div class="matching-rate-header">
              <span><strong>${detail.typeCode} ${detail.typeName}</strong> <small style="color:var(--text-tertiary);">(${detail.mappedQuestions.map(q=>'Q'+q).join(',') || '-'})</small> ${winnerBadge}</span>
              <span>${detail.actualScore > 0 ? '+'+detail.actualScore : detail.actualScore} / ${detail.maxScore}점 (<strong>${detail.matchPercent}%</strong>)</span>
            </div>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width: ${Math.max(5, detail.matchPercent)}%; background: ${detail.color};"></div>
            </div>
          </div>
        `;
        simMatchingBarsList.appendChild(itemDiv);
      });
    }

    // Update Result Card Mockup
    simMockupHeader.textContent = `"${evalResult.headerCopy}"`;
    simMockupName.textContent = evalResult.resultType.name;
    simMockupMeaning.textContent = `핵심 지표: ${evalResult.resultType.meaning}`;
    simMockupIcon.style.background = evalResult.resultType.color;
    simMockupIcon.textContent = cat.icon === 'sparkles' ? '✨' : (cat.icon === 'moon' ? '🌙' : '🩺');
    simMockupCondition.textContent = `작동조건: ${evalResult.resultType.condition}`;
    
    let typeBadgeClass = 'badge-matching';
    if (evalResult.resultType.typeCode === 'S') typeBadgeClass = 'badge-stable';
    if (evalResult.resultType.typeCode === 'C') typeBadgeClass = 'badge-complex';
    simMockupTypeCodeBadge.className = `badge ${typeBadgeClass}`;
    simMockupTypeCodeBadge.textContent = `${evalResult.resultType.typeCode} ${evalResult.resultType.categoryClass.toUpperCase()}`;
  }

  // Presets Handlers
  presetAllN.addEventListener('click', () => {
    resetAnswersToDefault();
    renderSimulatorQuestions();
    recalculateSimulator();
  });

  presetT1.addEventListener('click', () => {
    const cat = categories.find(c => c.id === simState.categoryId);
    const t1 = cat.types.find(t => t.typeCode === 'T1');
    resetAnswersToDefault();
    if (t1 && t1.mappedQuestions) {
      t1.mappedQuestions.forEach(qId => {
        simState.answers[qId] = simState.mode === 'twoScale' ? 'Y' : 'daily';
      });
    }
    renderSimulatorQuestions();
    recalculateSimulator();
  });

  presetT2.addEventListener('click', () => {
    const cat = categories.find(c => c.id === simState.categoryId);
    const t2 = cat.types.find(t => t.typeCode === 'T2');
    resetAnswersToDefault();
    if (t2 && t2.mappedQuestions) {
      t2.mappedQuestions.forEach(qId => {
        simState.answers[qId] = simState.mode === 'twoScale' ? 'Y' : 'daily';
      });
    }
    renderSimulatorQuestions();
    recalculateSimulator();
  });

  presetT3.addEventListener('click', () => {
    const cat = categories.find(c => c.id === simState.categoryId);
    const t3 = cat.types.find(t => t.typeCode === 'T3');
    resetAnswersToDefault();
    if (t3 && t3.mappedQuestions) {
      t3.mappedQuestions.forEach(qId => {
        simState.answers[qId] = simState.mode === 'twoScale' ? 'Y' : 'daily';
      });
    }
    renderSimulatorQuestions();
    recalculateSimulator();
  });

  presetAllY.addEventListener('click', () => {
    if (simState.mode === 'twoScale') {
      simState.answers = { 1: 'Y', 2: 'Y', 3: 'Y', 4: 'Y', 5: 'Y' };
    } else {
      simState.answers = { 1: 'daily', 2: 'daily', 3: 'daily', 4: 'daily', 5: 'daily' };
    }
    renderSimulatorQuestions();
    recalculateSimulator();
  });

  // -------------------------------------------------------------
  // TAB 5: Validation & Unit Tests Runner
  // -------------------------------------------------------------
  function runTests() {
    const testResults = window.KinsEngine.runAutomatedTests(categories, rules);
    unitTestsTbody.innerHTML = '';

    let passCount = 0;
    let failCount = 0;

    testResults.forEach(test => {
      if (test.passed) passCount++;
      else failCount++;

      const tr = document.createElement('tr');
      const passBadge = test.passed 
        ? '<span class="badge badge-stable">PASS</span>'
        : '<span class="badge badge-complex">FAIL</span>';

      tr.innerHTML = `
        <td><strong>${test.categoryName}</strong></td>
        <td>${test.scenarioName}</td>
        <td>
          <span style="color:var(--text-secondary);">${test.expectedType}</span> → 
          <strong>${test.actualType}</strong>
        </td>
        <td><strong>${test.totalScore > 0 ? '+'+test.totalScore : test.totalScore}점</strong></td>
        <td>${passBadge}</td>
      `;
      unitTestsTbody.appendChild(tr);
    });

    testTotalCount.textContent = testResults.length;
    testPassCount.textContent = passCount;
    testFailCount.textContent = failCount;
  }

  function runAudit() {
    const issues = window.KinsEngine.validateIntegrity(categories);
    integrityIssuesContainer.innerHTML = '';

    if (issues.length === 0) {
      integrityIssuesContainer.innerHTML = `
        <div style="background: #ECFDF5; border: 1px solid #A7F3D0; padding: 16px; border-radius: var(--radius-md); color: #065F46; font-size: 13px;">
          ✨ 모든 카테고리와 유형의 데이터 무결성 및 심의 규격 검사를 통과하였습니다.
        </div>
      `;
      return;
    }

    issues.forEach(iss => {
      const isWarn = iss.severity === 'warning';
      const bg = isWarn ? '#FFFBEB' : (iss.severity === 'error' ? '#FEF2F2' : '#F0F9FF');
      const border = isWarn ? '#FDE68A' : (iss.severity === 'error' ? '#FECDD3' : '#BAE6FD');
      const text = isWarn ? '#92400E' : (iss.severity === 'error' ? '#991B1B' : '#0369A1');
      const icon = isWarn ? '⚠️ 주의' : (iss.severity === 'error' ? '🚨 오류' : 'ℹ️ 알림');

      const card = document.createElement('div');
      card.style.cssText = `background: ${bg}; border: 1px solid ${border}; border-radius: var(--radius-md); padding: 12px 16px; font-size: 12px; color: ${text};`;
      card.innerHTML = `
        <div style="font-weight: 700; margin-bottom: 2px;">
          ${icon} · [${iss.categoryName}]
        </div>
        <div>${iss.message}</div>
      `;
      integrityIssuesContainer.appendChild(card);
    });
  }

  btnRunTests.addEventListener('click', () => {
    runTests();
    showToast('40개 표준 단위 테스트가 실행되었습니다.');
  });

  btnRunAudit.addEventListener('click', () => {
    runAudit();
    showToast('데이터 무결성 및 심의 감사를 완료했습니다.');
  });

  // -------------------------------------------------------------
  // TAB 6: JSON Export & Backup
  // -------------------------------------------------------------
  function renderExportJson() {
    const exportData = {
      modelName: "Kins Diagnosis System",
      version: rules.version,
      exportedAt: new Date().toISOString(),
      scoringRules: rules,
      categories: categories
    };

    const jsonStr = JSON.stringify(exportData, null, 2);
    jsonExportCode.textContent = jsonStr;
  }

  btnCopyJson.addEventListener('click', () => {
    const code = jsonExportCode.textContent;
    navigator.clipboard.writeText(code).then(() => {
      showToast('JSON 설정 데이터가 클립보드에 복사되었습니다!');
    }).catch(() => {
      showToast('클립보드 복사에 실패했습니다.', '⚠️');
    });
  });

  btnDownloadJson.addEventListener('click', () => {
    const code = jsonExportCode.textContent;
    const blob = new Blob([code], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kins_config_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('kins_config.json 파일이 다운로드되었습니다.');
  });

  // -------------------------------------------------------------
  // Reset to Default Data
  // -------------------------------------------------------------
  btnResetDefaults.addEventListener('click', () => {
    if (confirm('모든 카테고리, 유형, 계산식 설정을 원본 엑셀 기본값으로 초기화하시겠습니까?')) {
      localStorage.removeItem('kins_categories');
      localStorage.removeItem('kins_rules');
      categories = JSON.parse(JSON.stringify(window.DEFAULT_CATEGORIES));
      rules = JSON.parse(JSON.stringify(window.DEFAULT_SCORING_RULES));
      showToast('원본 엑셀 기본값으로 복원되었습니다.');
      switchTab(currentTab);
    }
  });

  // Initial Load
  switchTab('overview');
});
