/**
 * Kins Diagnosis Calculation Engine
 * Pure logic engine for computing scores, evaluating cases, and validating rules.
 */

const KinsEngine = {
  /**
   * Calculate single question score based on mode & answer value
   */
  getQuestionScore(answer, mode = 'twoScale', rules = DEFAULT_SCORING_RULES) {
    if (mode === 'twoScale') {
      const isYes = answer === 'Y' || answer === true || answer === 'yes' || answer === 1;
      return isYes ? rules.twoScale.Y : rules.twoScale.N;
    } else {
      // 5-scale: daily(+3), often(+2), normal(+1), rarely(0), never(-1)
      const val = String(answer).toLowerCase();
      if (val === 'daily' || val === '3') return rules.fiveScale.daily;
      if (val === 'often' || val === '2') return rules.fiveScale.often;
      if (val === 'normal' || val === '1') return rules.fiveScale.normal;
      if (val === 'rarely' || val === '0') return rules.fiveScale.rarely;
      return rules.fiveScale.never;
    }
  },

  /**
   * Get maximum possible score for a single question
   */
  getMaxQuestionScore(mode = 'twoScale', rules = DEFAULT_SCORING_RULES) {
    return mode === 'twoScale' ? rules.twoScale.Y : rules.fiveScale.daily;
  },

  /**
   * Compute full category diagnostic evaluation
   */
  evaluateDiagnosis(category, answers = {}, rules = DEFAULT_SCORING_RULES, mode = 'twoScale', userName = '김킨스') {
    if (!category || !category.questions) {
      throw new Error('Invalid category data supplied to evaluation engine');
    }

    const questionScores = category.questions.map((q) => {
      const ans = answers[q.id] !== undefined ? answers[q.id] : (mode === 'twoScale' ? 'N' : 'never');
      const score = this.getQuestionScore(ans, mode, rules);
      return {
        id: q.id,
        label: q.label,
        text: q.text,
        meaning: q.meaning,
        answer: ans,
        score: score,
        maxScore: this.getMaxQuestionScore(mode, rules)
      };
    });

    const totalScore = questionScores.reduce((sum, item) => sum + item.score, 0);

    let caseType = 'B';
    let caseLabel = 'Case B · 매칭형 (T1/T2/T3)';
    let resultType = null;
    let matchingDetails = [];
    let tieBreakApplied = false;

    // Case 분기 판별
    if (totalScore <= rules.thresholds.caseA) {
      caseType = 'A';
      caseLabel = 'Case A · 안정형 (S)';
      resultType = category.types.find(t => t.typeCode === 'S') || category.types[0];
    } else if (totalScore >= rules.thresholds.caseC) {
      caseType = 'C';
      caseLabel = 'Case C · 종합형 (C)';
      resultType = category.types.find(t => t.typeCode === 'C') || category.types[category.types.length - 1];
    } else {
      caseType = 'B';
      caseLabel = 'Case B · 매칭형 (T1/T2/T3)';

      const targetedTypes = category.types.filter(t => t.typeCode.startsWith('T'));

      matchingDetails = targetedTypes.map((t) => {
        const mappedQIds = t.mappedQuestions || [];
        let actualScore = 0;
        let maxScore = mappedQIds.length * this.getMaxQuestionScore(mode, rules);

        mappedQIds.forEach((qId) => {
          const qScoreObj = questionScores.find(item => item.id === qId);
          if (qScoreObj) {
            actualScore += qScoreObj.score;
          }
        });

        // 매칭 점수 = 실점 / 최대점
        const matchRatio = maxScore > 0 ? (actualScore / maxScore) : 0;
        const normalizedPercent = Math.max(0, Math.round(matchRatio * 100));

        return {
          typeCode: t.typeCode,
          typeName: t.name,
          meaning: t.meaning,
          mappedQuestions: mappedQIds,
          actualScore: actualScore,
          maxScore: maxScore,
          matchRatio: matchRatio,
          matchPercent: normalizedPercent,
          color: t.color,
          rawType: t
        };
      });

      // Find 최고 매칭 점수
      let maxRatio = -Infinity;
      matchingDetails.forEach(item => {
        if (item.matchRatio > maxRatio) {
          maxRatio = item.matchRatio;
        }
      });

      const topCandidates = matchingDetails.filter(item => Math.abs(item.matchRatio - maxRatio) < 0.0001);

      if (topCandidates.length > 1) {
        tieBreakApplied = true;
      }

      // Tie-break strategy: Default priority T1 > T2 > T3
      const winner = topCandidates[0] || matchingDetails[0];
      if (winner) {
        resultType = winner.rawType;
        matchingDetails = matchingDetails.map(item => ({
          ...item,
          isWinner: item.typeCode === winner.typeCode
        }));
      } else {
        resultType = category.types[0];
      }
    }

    // Header 문장 생성
    const nameToUse = userName && userName.trim() ? userName.trim() : '회원';
    const headerCopy = (rules.headerTemplate || "[이름]님, 당신의 신호는 [type] 쪽에 가까워요")
      .replace(/\[이름\]/g, nameToUse)
      .replace(/\[type\]/g, resultType.name);

    return {
      categoryId: category.id,
      categoryName: category.name,
      categoryCode: category.code,
      mode: mode,
      userName: nameToUse,
      questionScores: questionScores,
      totalScore: totalScore,
      caseType: caseType,
      caseLabel: caseLabel,
      resultType: resultType,
      matchingDetails: matchingDetails,
      tieBreakApplied: tieBreakApplied,
      headerCopy: headerCopy,
      metaAdReviewPassed: rules.metaAdReviewPassed !== false
    };
  },

  /**
   * Run automated unit test suite across all 10 categories
   */
  runAutomatedTests(categories = DEFAULT_CATEGORIES, rules = DEFAULT_SCORING_RULES) {
    const results = [];

    categories.forEach(cat => {
      // Test 1: 모두 N (총점 -5 -> Case A 안정형)
      const allNAnswers = { 1: 'N', 2: 'N', 3: 'N', 4: 'N', 5: 'N' };
      const resAllN = this.evaluateDiagnosis(cat, allNAnswers, rules, 'twoScale');
      results.push({
        categoryId: cat.id,
        categoryName: cat.name,
        scenarioName: '모두 N (총점 -5)',
        expectedCase: 'A',
        expectedType: cat.types.find(t => t.typeCode === 'S')?.name,
        actualCase: resAllN.caseType,
        actualType: resAllN.resultType.name,
        totalScore: resAllN.totalScore,
        passed: resAllN.caseType === 'A' && resAllN.resultType.typeCode === 'S'
      });

      // Test 2: Case B (T1 단독 Y)
      const t1 = cat.types.find(t => t.typeCode === 'T1');
      if (t1 && t1.mappedQuestions.length > 0) {
        const t1Answers = { 1: 'N', 2: 'N', 3: 'N', 4: 'N', 5: 'N' };
        t1.mappedQuestions.forEach(qId => { t1Answers[qId] = 'Y'; });
        const resT1 = this.evaluateDiagnosis(cat, t1Answers, rules, 'twoScale');
        results.push({
          categoryId: cat.id,
          categoryName: cat.name,
          scenarioName: `T1 매핑 문항(${t1.mappedQuestions.map(q => 'Q' + q).join(',')})만 Y`,
          expectedCase: 'B',
          expectedType: t1.name,
          actualCase: resT1.caseType,
          actualType: resT1.resultType.name,
          totalScore: resT1.totalScore,
          passed: resT1.caseType === 'B' && resT1.resultType.typeCode === 'T1'
        });
      }

      // Test 3: 3개 문항 Y (총점 +7 -> Case C 복합형)
      const threeYAnswers = { 1: 'Y', 2: 'Y', 3: 'Y', 4: 'N', 5: 'N' };
      const resThreeY = this.evaluateDiagnosis(cat, threeYAnswers, rules, 'twoScale');
      results.push({
        categoryId: cat.id,
        categoryName: cat.name,
        scenarioName: 'Q1, Q2, Q3 Y (총점 +7)',
        expectedCase: 'C',
        expectedType: cat.types.find(t => t.typeCode === 'C')?.name,
        actualCase: resThreeY.caseType,
        actualType: resThreeY.resultType.name,
        totalScore: resThreeY.totalScore,
        passed: resThreeY.caseType === 'C' && resThreeY.resultType.typeCode === 'C'
      });

      // Test 4: 모두 Y (총점 +15 -> Case C 복합형)
      const allYAnswers = { 1: 'Y', 2: 'Y', 3: 'Y', 4: 'Y', 5: 'Y' };
      const resAllY = this.evaluateDiagnosis(cat, allYAnswers, rules, 'twoScale');
      results.push({
        categoryId: cat.id,
        categoryName: cat.name,
        scenarioName: '모두 Y (총점 +15)',
        expectedCase: 'C',
        expectedType: cat.types.find(t => t.typeCode === 'C')?.name,
        actualCase: resAllY.caseType,
        actualType: resAllY.resultType.name,
        totalScore: resAllY.totalScore,
        passed: resAllY.caseType === 'C' && resAllY.resultType.typeCode === 'C'
      });
    });

    return results;
  },

  /**
   * Validate data integrity across all categories and types
   */
  validateIntegrity(categories = DEFAULT_CATEGORIES) {
    const issues = [];

    categories.forEach(cat => {
      // 1. 필수 타입 체크 (S, C, T1, T2, T3)
      const typeCodes = cat.types.map(t => t.typeCode);
      ['S', 'T1', 'T2', 'T3', 'C'].forEach(requiredCode => {
        if (!typeCodes.includes(requiredCode)) {
          issues.push({
            categoryId: cat.id,
            categoryName: cat.name,
            severity: 'error',
            message: `필수 진단 유형 코드 [${requiredCode}] 누락됨`
          });
        }
      });

      // 2. 문항 매핑 중복 또는 누락 체크
      const mappedInTargeted = new Set();
      const duplicateMap = {};

      cat.types.filter(t => t.typeCode.startsWith('T')).forEach(t => {
        (t.mappedQuestions || []).forEach(qId => {
          mappedInTargeted.add(qId);
          duplicateMap[qId] = (duplicateMap[qId] || 0) + 1;
        });
      });

      // 1~5번 문항 중 T1~T3에 한 번도 매핑되지 않은 문항 체크
      for (let q = 1; q <= 5; q++) {
        if (!mappedInTargeted.has(q)) {
          issues.push({
            categoryId: cat.id,
            categoryName: cat.name,
            severity: 'warning',
            message: `Q${q} 문항이 T1~T3 매칭 유형에 매핑되지 않음 (미매핑 문항)`
          });
        }
      }

      // 문항 중복 매핑 체크
      Object.keys(duplicateMap).forEach(qId => {
        if (duplicateMap[qId] > 1) {
          issues.push({
            categoryId: cat.id,
            categoryName: cat.name,
            severity: 'notice',
            message: `Q${qId} 문항이 복수의 매칭 유형(T1/T2/T3)에 중복 매핑됨 (${duplicateMap[qId]}회)`
          });
        }
      });

      // 3. 8자 이내 네이밍 규칙 검사
      cat.types.forEach(t => {
        if (t.name.length > 8) {
          issues.push({
            categoryId: cat.id,
            categoryName: cat.name,
            severity: 'notice',
            message: `유형명 '${t.name}' (${t.name.length}자)이 권장 규격(8자 이내)을 초과함`
          });
        }
      });
    });

    return issues;
  }
};

if (typeof window !== "undefined") {
  window.KinsEngine = KinsEngine;
}
