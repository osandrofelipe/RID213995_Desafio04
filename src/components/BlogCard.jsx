export function BlogCard() {
return (
      <section id="blog" className="mt-5 bg-[#EDF7FA] mr-[72px] py-10 md:pr-20 md:pl-[135px] rounded-lg max-sm:items-center max-sm:px-6 max-sm:mx-0">
        <div className="max-w-[1224px] px-4 sm:px-6 lg:px-8 max-sm:px-0">
        <h2 className="text-[22px] text-[#21243D] font-normal mb-6">Blog</h2>
        <div className="grid grid-cols-2 gap-[92px] max-md:grid-cols-1 max-md:gap-10">
          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-bold text-[26px] text-[#21243D]">
              Making a design system from scratch
            </h3>
            <p className="text-[18px] font-normal text-[#21243D] mt-4">12 Feb 2030 · Design, Pattern</p>
            <p className="text-[16px] font-normal mt-3 text-[#21243D] leading-relaxed">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
              Velit officia consequat duis enim velit mollit. Exercitation veniam
              consequat sunt nostrud amet.
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow-sm">
            <h3 className="font-bold text-[26px] text-gray-900">
              Creating pixel perfect icons in Figma
            </h3>
            <p className="text-[18px] font-normal text-[#21243D] mt-4">12 Feb 2030 · Figma, Icon Design</p>
            <p className="text-[16px] font-normal mt-3 text-[#21243D] leading-relaxed">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
              Velit officia consequat duis enim velit mollit. Exercitation veniam
              consequat sunt nostrud amet.
            </p>
          </div>
        </div>
        </div>
      </section>
);
}