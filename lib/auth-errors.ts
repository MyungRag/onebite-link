const signUpErrors: Record<string, string> = {
  user_already_exists: "이미 가입된 이메일입니다.",
  email_exists: "이미 가입된 이메일입니다.",
  validation_failed: "이메일 형식이 올바르지 않습니다.",
  email_address_invalid: "사용할 수 없는 이메일입니다. 다른 이메일을 입력해 주세요.",
  email_address_not_authorized: "인증 메일을 보낼 수 없는 이메일입니다. 다른 이메일을 입력해 주세요.",
  weak_password: "비밀번호가 너무 짧거나 단순합니다. 더 길고 복잡한 비밀번호를 입력해 주세요.",
  over_email_send_rate_limit: "인증 메일을 너무 많이 요청했습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  signup_disabled: "현재 회원가입을 할 수 없습니다.",
  email_provider_disabled: "현재 회원가입을 할 수 없습니다.",
};

const signInErrors: Record<string, string> = {
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
  validation_failed: "이메일 형식이 올바르지 않습니다.",
  email_not_confirmed: "이메일 인증이 완료되지 않았습니다. 받은 메일에서 인증을 완료해 주세요.",
  user_banned: "사용이 정지된 계정입니다.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  email_provider_disabled: "현재 로그인할 수 없습니다.",
  kakao_cancelled: "카카오 로그인이 취소됐습니다.",
  kakao_failed: "카카오로 로그인하지 못했습니다. 잠시 후 다시 시도해 주세요.",
};

const resetEmailErrors: Record<string, string> = {
  validation_failed: "이메일 형식이 올바르지 않습니다.",
  email_address_invalid: "사용할 수 없는 이메일입니다. 다른 이메일을 입력해 주세요.",
  email_address_not_authorized: "메일을 보낼 수 없는 이메일입니다. 다른 이메일을 입력해 주세요.",
  over_email_send_rate_limit: "메일을 너무 많이 요청했습니다. 잠시 후 다시 시도해 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};

const updatePasswordErrors: Record<string, string> = {
  same_password: "기존 비밀번호와 다른 비밀번호를 입력해 주세요.",
  weak_password: "비밀번호가 너무 짧거나 단순합니다. 더 길고 복잡한 비밀번호를 입력해 주세요.",
  session_expired: "리셋 링크가 만료됐습니다. 링크를 다시 받아 주세요.",
  session_not_found: "리셋 링크가 만료됐습니다. 링크를 다시 받아 주세요.",
  over_request_rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
};

export function signUpErrorMessage(code?: string) {
  return (code && signUpErrors[code]) || "회원가입하지 못했습니다. 잠시 후 다시 시도해 주세요.";
}

export function signInErrorMessage(code?: string) {
  return (code && signInErrors[code]) || "로그인하지 못했습니다. 잠시 후 다시 시도해 주세요.";
}

export function resetEmailErrorMessage(code?: string) {
  return (
    (code && resetEmailErrors[code]) || "리셋 링크를 발송하지 못했습니다. 잠시 후 다시 시도해 주세요."
  );
}

export function updatePasswordErrorMessage(code?: string) {
  return (
    (code && updatePasswordErrors[code]) ||
    "비밀번호를 재설정하지 못했습니다. 잠시 후 다시 시도해 주세요."
  );
}
