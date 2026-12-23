import React from 'react';

export default function LoginFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-700">
        <span>© 2005-2026 List.am</span>
        <div className="flex items-center gap-6">
          <a href="#help" onClick={(e) => e.preventDefault()} className="hover:text-[#007bff]">
            Տեղեկանք
          </a>
          <a href="#contact" onClick={(e) => e.preventDefault()} className="hover:text-[#007bff]">
            Հետադարձ կապ
          </a>
          <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-[#007bff]">
            Օգտագործման համաձայնագիր
          </a>
        </div>
      </div>
    </footer>
  );
}
