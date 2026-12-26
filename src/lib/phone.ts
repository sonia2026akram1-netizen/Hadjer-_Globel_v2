// Country-aware phone validation and canonical normalization shared by client and server.

export function stripPhoneNoise(raw: string): string {
  return raw.replace(/[\s\-().]/g, "").trim();
}

export function normalizePhoneKey(raw: string, country = "DZ"): string {
  let cleaned = stripPhoneNoise(raw);
  if (cleaned.startsWith("00")) {
    cleaned = `+${cleaned.slice(2)}`;
  }

  const upper = country.toUpperCase();
  if (upper === "DZ") {
    if (cleaned.startsWith("+2130")) return `+213${cleaned.slice(5)}`;
    if (/^0[567][0-9]{8}$/.test(cleaned)) return `+213${cleaned.slice(1)}`;
    if (/^[567][0-9]{8}$/.test(cleaned)) return `+213${cleaned}`;
  } else if (upper === "TN") {
    if (cleaned.startsWith("+2160")) return `+216${cleaned.slice(5)}`;
    if (/^[24579][0-9]{7}$/.test(cleaned)) return `+216${cleaned}`;
  } else if (upper === "FR") {
    if (cleaned.startsWith("+330")) return `+33${cleaned.slice(4)}`;
    if (/^0[1-9][0-9]{8}$/.test(cleaned)) return `+33${cleaned.slice(1)}`;
  } else if (upper === "TR") {
    if (cleaned.startsWith("+900")) return `+90${cleaned.slice(4)}`;
    if (/^05[0-9]{9}$/.test(cleaned)) return `+90${cleaned.slice(1)}`;
    if (/^5[0-9]{9}$/.test(cleaned)) return `+90${cleaned}`;
  }

  return cleaned;
}

export type PhoneValidationResult =
  { valid: true; normalized: string } | { valid: false; message: string };

export function validatePhoneForCountry(raw: string, country = "DZ"): PhoneValidationResult {
  const cleaned = stripPhoneNoise(raw);
  if (!cleaned) {
    return { valid: false, message: "يرجى إدخال رقم الهاتف" };
  }

  const normalized = normalizePhoneKey(cleaned, country);
  const upper = country.toUpperCase();

  if (upper === "DZ") {
    if (/^\+213[567][0-9]{8}$/.test(normalized)) {
      return { valid: true, normalized };
    }
    return {
      valid: false,
      message: "أدخل رقم هاتف جزائري صحيح (10 أرقام تبدأ بـ 05 أو 06 أو 07، أو بصيغة +213)",
    };
  }

  if (upper === "TN") {
    if (/^\+216[24579][0-9]{7}$/.test(normalized)) {
      return { valid: true, normalized };
    }
    return {
      valid: false,
      message: "أدخل رقم هاتف تونسي صحيح (8 أرقام أو بصيغة +216)",
    };
  }

  if (upper === "FR") {
    if (/^\+33[1-9][0-9]{8}$/.test(normalized)) {
      return { valid: true, normalized };
    }
    return {
      valid: false,
      message: "أدخل رقم هاتف فرنسي صحيح بصيغة +33 أو 06/07 (10 أرقام)",
    };
  }

  if (upper === "TR") {
    if (/^\+90[2-5][0-9]{9}$/.test(normalized)) {
      return { valid: true, normalized };
    }
    return {
      valid: false,
      message: "أدخل رقم هاتف تركي صحيح بصيغة +90 أو 05 (11 رقماً)",
    };
  }

  if (/^\+[1-9][0-9]{7,14}$/.test(normalized) || /^[0-9]{8,15}$/.test(normalized)) {
    return { valid: true, normalized };
  }
  return {
    valid: false,
    message: "أدخل رقم هاتف دولي صحيح يتضمن رمز الدولة (مثال: +33 أو +90)",
  };
}
