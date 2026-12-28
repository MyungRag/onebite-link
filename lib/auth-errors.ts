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

export function signUpErrorMessage(code?: string) {
  return (code && signUpErrors[code]) || "회원가입하지 못했습니다. 잠시 후 다시 시도해 주세요.";
}
