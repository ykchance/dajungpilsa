const ritualSteps = [
  {
    number: "01",
    title: "숨을 고릅니다",
    description: "깊이 숨을 들이쉬고, 천천히 내쉽니다.\n몸과 마음을 현재로 가져옵니다."
  },
  {
    number: "02",
    title: "오늘의 문장을 읽습니다",
    description: "준비된 문장을 소리 내어 또는 마음속으로\n천천히 읽습니다."
  },
  {
    number: "03",
    title: "천천히 손으로 씁니다",
    description: "펜을 들고, 한 획 한 획 정성을 담아\n문장을 필사합니다."
  },
  {
    number: "04",
    title: "다정한 질문에 답합니다",
    description: "문장이 불러일으킨 생각과 감정을\n자유롭게 적어봅니다."
  },
  {
    number: "05",
    title: "하루를 축복합니다",
    description: "오늘 하루에 감사하며,\n나에게 다정한 한마디를 건넵니다."
  }
];

export const RitualSection = () => {
  return (
    <section id="ritual" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-24">
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Ritual</p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground">
              다정필사 루틴
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              매일 10분, 나를 위한 고요한 시간을 만드는 다섯 단계.
            </p>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {ritualSteps.map((step, index) => (
                <div 
                  key={index}
                  className="relative flex gap-8 md:gap-12"
                >
                  {/* Number Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-paper border border-border flex items-center justify-center">
                      <span className="font-serif text-accent text-sm md:text-base">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2 md:pt-4">
                    <h3 className="font-serif text-lg md:text-xl text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base whitespace-pre-line">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="mt-20 text-center">
            <div className="w-12 h-px bg-border mx-auto mb-8" />
            <p className="font-serif text-lg md:text-xl text-foreground/70 italic">
              "의식은 평범한 시간을 신성하게 만듭니다."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
