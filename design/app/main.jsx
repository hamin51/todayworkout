function App() {
  return (
    <DesignCanvas>
      <DCSection id="core" title="핵심 플로우" subtitle="온보딩 · 메인 피드 · 루틴 상세 · 오운완 업로드 (390×844 모바일 웹)">
        <DCArtboard id="onboarding" label="01 · 온보딩 / 로그인" width={390} height={844}><OnboardingScreen /></DCArtboard>
        <DCArtboard id="feed" label="02 · 메인 피드 (필터 · 무한 스크롤)" width={390} height={844}><FeedScreen /></DCArtboard>
        <DCArtboard id="detail" label="03 · 루틴 상세 (내 캘린더로 가져오기)" width={390} height={844}><RoutineDetailScreen /></DCArtboard>
        <DCArtboard id="upload" label="04 · 오운완 업로드 (압축 · 스티커 합성)" width={390} height={844}><UploadScreen /></DCArtboard>
      </DCSection>

      <DCSection id="cards" title="피드 카드 변주" subtitle="좋아요·댓글을 뺀 MVP — '가져감 수'를 핵심 지표로 노출">
        <DCArtboard id="full" label="A · 풀블리드형 (라이브 피드)" width={344} height={474}><CardVariantFull /></DCArtboard>
        <DCArtboard id="compact" label="B · 컴팩트 리스트형" width={344} height={376}><CardVariantCompact /></DCArtboard>
        <DCArtboard id="mag" label="C · 매거진 / 오버레이형" width={300} height={375}><CardVariantMagazine /></DCArtboard>
      </DCSection>

      <DCSection id="stickers" title="오운완 스티커 변주" subtitle="Canvas로 사진 위 좌상단에 합성되는 볼륨 스티커">
        <DCArtboard id="st-detail" label="볼륨 카드형 (종목 3개 + 총 볼륨)" width={300} height={300}><StickerStudy variant="detail" /></DCArtboard>
        <DCArtboard id="st-minimal" label="미니멀형 (총 볼륨 · 분할)" width={300} height={300}><StickerStudy variant="minimal" /></DCArtboard>
      </DCSection>

      <DCSection id="share" title="동적 SEO 공유 프리뷰" subtitle="SSR로 OG 태그를 실시간 생성 — 링크마다 매력적인 프리뷰">
        <DCArtboard id="kakao" label="카카오톡 공유 말풍선" width={324} height={300}><KakaoShareCard /></DCArtboard>
        <DCArtboard id="og" label="OG 언퍼를 + URL 쿼리 동기화" width={344} height={432}><OGUnfurlCard /></DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
