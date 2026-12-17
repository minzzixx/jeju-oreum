/*
 * 앱 설정 — AI 연결 설정은 모두 여기 한 곳에서만 바꿉니다.
 * 지금은 '연결 안 함'(enabled:false) 상태예요. 이 상태에서는 규칙 추천만 보여 줍니다.
 *
 * 주의: 이 파일은 브라우저에 그대로 내려가기 때문에 API 키 같은 비밀값을 넣으면 안 돼요.
 *       키는 앱이 아니라 'endpoint'가 가리키는 중계 서버에만 두세요. (docs/AI연결구조.md 참고)
 */
window.OLLE_CONFIG = {
  ai: {
    // true로 바꾸고 endpoint를 채우면 AI 추천 버튼이 켜져요.
    enabled: false,

    // 중계 서버 주소. 예: 'https://내-서버.example.com/olle/recommend'
    // 앱은 { systemPrompt, request }를 POST로 보내고, { recommendations: [...] } 모양의 JSON을 기대해요.
    endpoint: '',

    // AI에게 매번 똑같이 보낼 고정 지시가 들어 있는 파일 (앱 폴더 기준 경로)
    systemPromptPath: 'prompts/system-prompt.md',

    // 이 시간(밀리초) 안에 답이 없으면 규칙 추천으로 돌아가요.
    timeoutMs: 15000
  }
};
