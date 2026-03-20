import { Button, Input } from "@base-ui/react";
import { Building2, Send } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 px-6 py-24 text-slate-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-10 flex items-center gap-3">
            <Building2 className="h-10 w-10 text-blue-200" />
            <h2 className="text-2xl font-black tracking-tight text-white">
              EliteCentral<span className="text-blue-200">VN</span>
            </h2>
          </div>
          <p className="mb-10 text-base leading-relaxed font-medium">
            Cổng thông tin hàng đầu về bất động sản cao cấp tại Miền Trung Việt
            Nam. Chúng tôi chuyên về các dự án đầu tư sinh lời cao và bảo tồn di
            sản.
          </p>
          <div className="flex gap-5">
            {["facebook", "twitter", "instagram"].map((social) => (
              <a
                key={social}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/5 bg-slate-900 transition-all hover:bg-blue-200 hover:text-white"
                href="#"
              >
                <Send className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-10 text-xs font-bold tracking-[0.2em] text-white uppercase">
            Khu vực
          </h4>
          <ul className="space-y-5 text-base font-medium">
            {[
              "Thành phố Đà Nẵng",
              "Phố cổ Hội An",
              "Tỉnh Quảng Nam",
              "Bán đảo Sơn Trà",
              "Vùng ven biển Non Nước",
            ].map((link) => (
              <li key={link}>
                <a className="transition-colors hover:text-blue-200" href="#">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-10 text-xs font-bold tracking-[0.2em] text-white uppercase">
            Công ty
          </h4>
          <ul className="space-y-5 text-base font-medium">
            {[
              "Về chúng tôi",
              "Dịch vụ đại lý",
              "Tin tức thị trường",
              "Tuyển dụng",
              "Liên hệ",
            ].map((link) => (
              <li key={link}>
                <a className="transition-colors hover:text-blue-200" href="#">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-10 text-xs font-bold tracking-[0.2em] text-white uppercase">
            Bản tin
          </h4>
          <p className="mb-8 text-base font-medium">
            Cập nhật những dự án bất động sản hạng sang mới nhất.
          </p>
          <div className="flex gap-3">
            <Input placeholder="Địa chỉ Email" type="email" />
            <Button className="h-12 w-12 rounded-xl bg-blue-200 p-0 text-white">
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/5 pt-10 text-xs font-bold tracking-widest uppercase md:flex-row">
        <p>© 2024 EliteCentralVN Real Estate. Bảo lưu mọi quyền.</p>
        <div className="flex gap-8">
          <a
            className="border-b-2 border-blue-200 pb-1 text-white hover:text-blue-200"
            href="#"
          >
            Tiếng Việt
          </a>
          <a className="transition-colors hover:text-blue-200" href="#">
            English
          </a>
        </div>
      </div>
    </footer>
  );
};
