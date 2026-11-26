# 무료 영어 말하기 게임 배포
1. Supabase 무료 프로젝트 생성 → SQL Editor에서 schema.sql 실행 (새 프로젝트 기준).
2. GitHub 비공개 저장소에 이 폴더 내부 파일 전체 업로드.
3. Vercel에서 Import, Framework Other, Output Directory public.
4. 환경변수 SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SESSION_SECRET(긴 무작위 값), TEACHER_PASSWORD 설정. 비밀키는 GitHub에 올리지 마세요.
5. Deploy 후 /clinic, /island, /teacher 접속. Chrome HTTPS 및 마이크 권한 필요.

자동 점수는 표현 일치도 70%, 단어 완성도 30%입니다. 발화 시간은 참고용이며 전문 발음·유창성 점수가 아닙니다. 음성 인식은 브라우저 외부 서비스에 의존할 수 있으며 원본 음성은 앱에 저장하지 않습니다. 학생 이름과 인식 텍스트는 DB에 저장합니다. 학교 개인정보 승인 및 접근 제한, 요청량 제한, 보존·삭제 정책을 마련한 뒤 실제 학생에게 사용하세요. 학생 신원 인증 및 교사 점수 수정, 무작위 암호 퍼즐은 미구현입니다. 서버는 클라이언트 음성 인식 결과를 신뢰하므로 고부담 평가에 적합하지 않습니다. 실제 브라우저 음성 인식 및 Supabase 배포는 미검증입니다. 기존 DB를 재사용하지 말고 새 프로젝트를 권장합니다.
