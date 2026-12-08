/* Adapt the multilingual AI examples to the same local filters as Inventory. */
(function (root) {
  'use strict';

  const digits = { 零: 0, 〇: 0, 一: 1, 二: 2, 兩: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const units = { 十: 10, 百: 100, 千: 1000 };

  function amount(text) {
    const input = text.replace(/[\s,]/g, '');
    const number = input.match(/^(\d+(?:\.\d+)?)(k|thousand|千|萬|万|만)?$/);
    if (number) return Number(number[1]) * (/[萬万만]/.test(number[2]) ? 10000 : number[2] ? 1000 : 1);
    let total = 0, section = 0, digit = 0;
    for (const char of input) {
      if (Object.prototype.hasOwnProperty.call(digits, char)) digit = digits[char];
      else if (units[char]) {
        section += (digit || 1) * units[char];
        digit = 0;
      } else if (char === '萬' || char === '万') {
        total += (section + digit || 1) * 10000;
        section = digit = 0;
      } else return NaN;
    }
    return total + section + digit;
  }

  const numeric = '(\\d[\\d,]*(?:\\.\\d+)?|[零〇一二兩两三四五六七八九十百千萬万]+)(?:\\s*([k千萬万만]))?';
  const measure = '(km\\b|kilomet(?:er|re)s?\\b|公里|千米|킬로미터|加元|加拿大元|캐나다\\s*달러|달러|元)?';
  const limits = '(低於|低于|少於|少于|不超過|不超过|最多|以下|以內|以内|이하|미만)';
  const boundFirst = new RegExp(limits + '\\s*' + numeric + '\\s*' + measure, 'gi');
  const boundLast = new RegExp(numeric + '\\s*' + measure + '\\s*' + limits, 'gi');

  function limit(comparison, number, suffix, unit) {
    const op = /低於|低于|少於|少于|미만/.test(comparison) ? '<' : '<=';
    const value = amount(number + (suffix || ''));
    return /^(?:km|kilomet|公里|千米|킬로미터)/i.test(unit || '') ? ` ${op} ${value} km ` : ` ${op} $${value} `;
  }

  const vocabulary = [
    [/(?:無|无|沒有|没有|未有|未曾發生|未曾发生)\s*(?:發生|发生)?\s*(?:事故|肇事|碰撞)(?:紀錄|记录)?|零事故|무사고|사고\s*(?:이력\s*)?(?:없는|없음|없어|없다)/gi, 'no reported accidents'],
    [/(?:非|不含)(?:純電|纯电|電動|电动)(?:車|车)?|(?:전기차|전기 자동차)\s*(?:제외|빼고)/gi, 'no electric cars'],
    [/純電(?:車|车)?|纯电(?:車|车)?|電動(?:車|车)?|电动(?:車|车)?|電車|电车|전기(?:차| 자동차)?/gi, 'electric'],
    [/油電|油电|混能|混合動力|混合动力|混動|混动|하이브리드/gi, 'hybrid'],
    [/休旅車?|運動型多用途(?:車|车)?|运动型多用途(?:車|车)?/gi, 'suv'],
    [/轎跑(?:車|车)?|轿跑(?:車|车)?|雙門|双门|쿠페/gi, 'coupe'],
    [/房車|房车|轎車|轿车|세단/gi, 'sedan'],
    [/梅賽德斯(?:賓士|奔馳)?|梅赛德斯(?:奔驰)?|賓士|奔驰|奔馳|벤츠/gi, 'mercedes'],
    [/奧迪|奥迪|아우디/gi, 'audi'],
    [/保時捷|保时捷|포르쉐/gi, 'porsche'],
    [/豐田|丰田|토요타/gi, 'toyota'],
    [/車輛|车辆|汽車|汽车|找車|找车|자동차|차량/gi, 'vehicle'],
    [/里程(?:少於|少于)?(?=\s*[<>])|公里數|公里数|주행거리(?=\s*[<>])|(?:以下|以內|以内|이하)(?=\s*[,，、])|인(?=\s|$)|的(?=\s|$)/gi, ' ']
  ];

  function localQuery(query) {
    let value = String(query ?? '').normalize('NFKC');
    if (!/[\p{Script=Han}\p{Script=Hangul}]/u.test(value)) return value;
    value = value.replace(boundFirst, (_, comparison, number, suffix, unit) => limit(comparison, number, suffix, unit));
    value = value.replace(boundLast, (_, number, suffix, unit, comparison) => limit(comparison, number, suffix, unit));
    for (const [pattern, replacement] of vocabulary) value = value.replace(pattern, ` ${replacement} `);
    return value.trim();
  }

  function driveAiFindV73(query, cars) {
    const matcher = root ? root.DriveInventorySearchV65 : require('./inventory-keywords-v65.js');
    return matcher.filter(cars, localQuery(query));
  }

  if (root) root.driveAiFindV73 = driveAiFindV73;
  if (typeof module === 'object' && module.exports) module.exports = driveAiFindV73;
})(typeof window !== 'undefined' ? window : null);
