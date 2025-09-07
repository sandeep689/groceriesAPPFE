
import SignupPage from '../../Components/SignupPage';
import LoginPage from '../../Components/LoginPage';
// import HeaderPage from '../../Components/HeaderPage';
export default function Home() {
  return (
    <>
    {/* <HeaderPage/> */}
      <div>
        <SignupPage/>
      </div>
      <div>
        <LoginPage />
      </div>
    </>
  );
}
