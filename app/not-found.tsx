import MainLayout from "./(main)/layout";
import NotFound from "./(main)/not-found";

// 없는 주소는 루트 레이아웃만 적용되므로 헤더와 사이드바를 직접 감싼다.
export default function RootNotFound() {
  return (
    <MainLayout>
      <NotFound />
    </MainLayout>
  );
}
