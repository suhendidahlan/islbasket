import FormLogin from "@/components/auth/form-login";

const Login = () => {
  return (
    <div className="">
      <p className="text-center text-sm text-white mx-6 italic bg-green-500/70 px-2 py-4 mt-4 font-bold rounded-md">
        Selamat, akun anda berhasil terverifikasi. Silahkan Login untuk masuk ke
        akun anda.
      </p>
      <div className="flex justify-around items-center">
        <FormLogin />
      </div>
    </div>
  );
};

export default Login;
