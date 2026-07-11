import aboutTableImage from "@/assets/about-table-enhanced.jpg";

export const AboutSection = () => {
  const philosophies = [
    {
      number: "01",
      title: "다정함은 매일의 연습입니다",
      description: "오늘 나에게 건네는 한 문장이\n내일의 나를 만듭니다."
    },
    {
      number: "02", 
      title: "우리는 서로의 문장입니다",
      description: "당신이 쓴 문장은 누군가의 하루를 위로하고,\n누군가의 문장은 당신에게 용기가 됩니다."
    },
    {
      number: "03",
      title: "손글씨 시간은 삶의 의식입니다",
      description: "숨을 고르고, 펜을 들고, 천천히 쓰는 시간.\n\n우리는 이 고요한 의식 속에서\n몸과 마음과 호흡을 정렬합니다."
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-24">
            <p className="text-accent text-sm tracking-widest uppercase mb-4">About</p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground">
              나에게 다정필사란?
            </h2>
          </div>

          {/* Intro */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-24">
            <div>
              <img 
                src={aboutTableImage} 
                alt="노트와 펜" 
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <p className="text-muted-foreground leading-loose mb-6">
                바쁜 일상 속에서 우리는 자신에게 다정한 말을 건네는 것을 잊고 삽니다. 
                손글씨로 문장을 쓰는 시간은 자신을 돌아보고, 마음을 어루만지는 작은 의식입니다.
              </p>
              <p className="text-muted-foreground leading-loose">
                나에게 다정필사는 손글씨를 통해 자기 자신에게 다정해지는 법을 연습하고, 
                서로의 문장을 나누며 함께 성장하는 커뮤니티입니다.
              </p>
            </div>
          </div>

          {/* Philosophy Cards */}
          <div className="space-y-8 md:space-y-12">
            {philosophies.map((philosophy, index) => (
              <div 
                key={index}
                className="bg-paper rounded-xl p-8 md:p-10 border border-border/50"
              >
                <div className="flex items-start gap-6">
                  <span className="text-accent font-serif text-xl opacity-60">
                    {philosophy.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-foreground mb-4">
                      {philosophy.title}
                    </h3>
                    <p className="text-muted-foreground leading-loose whitespace-pre-line">
                      {philosophy.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quote - 단독 섹션, 충분한 여백 */}
          <blockquote className="mt-24 mb-8 text-center max-w-2xl mx-auto py-16 border-t border-b border-border/20">
            <p className="font-serif text-xl md:text-2xl lg:text-3xl text-foreground/70 leading-relaxed">
              "손글씨는 느림의 언어입니다.<br />
              느리게 쓸수록 마음이 말을 시작합니다."
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
};
