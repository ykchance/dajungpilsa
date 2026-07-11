import calligraphyImage from "@/assets/calligraphy-detail-enhanced.jpg";
import notebookImage from "@/assets/notebook-flatlay-enhanced.jpg";

const archiveItems = [
  {
    content: "다정필사 덕분에\n올해의 시간이 조금 더 따뜻해졌습니다.\n함께 문장을 나누던 순간들이 오래 남을 것 같아요.",
    author: "이*은",
    date: "2025.06 가입"
  },
  {
    content: "해가 가기 전 다정필사를 만난 것이\n올해 기억에 남는 선택 중 하나입니다.\n꾸준히, 천천히 이어가고 싶습니다.",
    author: "양*리",
    date: "2025.12 가입"
  },
  {
    content: "워크숍은 서로의 세계를 조용히 건네받는 시간이었습니다.\n한 사람 한 사람이 스승이 되는 이 모임이 참 소중합니다.",
    author: "나**무",
    date: "2024.06 가입"
  }
];

export const ArchiveSection = () => {
  return (
    <section id="archive" className="py-24 md:py-32 bg-paper">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-24">
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Archive</p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground">
              서로의 문장
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              함께 써온 시간 속에서 남은 말들
            </p>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-16">
            <div className="col-span-2 md:col-span-2">
              <img 
                src={calligraphyImage} 
                alt="손글씨" 
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
            </div>
            <div className="col-span-2 md:col-span-1">
              <img 
                src={notebookImage} 
                alt="노트" 
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {archiveItems.map((item, index) => (
              <div 
                key={index}
                className="bg-background rounded-xl p-6 md:p-8 border border-border/30"
              >
                <p className="font-serif text-base md:text-lg text-foreground leading-relaxed mb-6 whitespace-pre-line">
                  {item.content}
                </p>
                <p className="text-sm text-muted-foreground">
                  — {item.author} · {item.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
