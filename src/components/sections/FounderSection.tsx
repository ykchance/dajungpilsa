import founderImage from "@/assets/founder-portrait-enhanced.jpg";

export const FounderSection = () => {
  return (
    <section id="founder" className="py-24 md:py-32 bg-paper">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-24">
            <p className="text-accent text-sm tracking-widest uppercase mb-4">Founder</p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground">문장 정원사 이야기</h2>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
            {/* Image */}
            <div className="md:col-span-2">
              <div className="relative">
                <img src={founderImage} alt="문장 정원사" className="rounded-lg shadow-lg w-full" />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-full -z-10" />
              </div>
            </div>

            {/* Story */}
            <div className="md:col-span-3 space-y-6">
              <p className="font-serif text-lg text-foreground/80 leading-loose">
                저는 사람들의 마음이
                <br />
                어떤 언어로 표현되는지
                <br />
                오래 지켜보며 살아왔습니다.
              </p>

              <p className="text-muted-foreground leading-loose">
                항공사 승무원과 교육 담당자로 일하며 수많은 사람들을 만났습니다. 그 시간 동안 깨달은 것이 있습니다.
                사람들은 누구나 자신에게 건네고 싶은 말이 있다는 것을.
              </p>

              <p className="text-muted-foreground leading-loose">
                2020년, 저는 처음으로 나에게 다정한 문장을 쓰기 시작했습니다. 매일 아침, 숨을 고르고 천천히 펜을
                움직이는 시간. 그 작은 의식이 제 삶을 바꾸었습니다.
              </p>

              <blockquote className="quote-block">
                <p className="font-serif text-lg text-foreground/80 italic">
                  "문장은 씨앗과 같습니다. 매일 한 줄씩 쓰다 보면 어느새 마음속에 정원이 자라납니다."
                </p>
              </blockquote>

              <p className="text-muted-foreground leading-loose">
                지금 저는 손글씨 커뮤니티를 운영하며, 독서 모임과 명상모임을 이끌고, 사람들이 서로의 문장이 되어주는
                공간을 만들어가고 있습니다. '우리는 서로의 문장입니다'라는 책을 준비하며, 더 많은 사람들에게 다정함의
                연습을 전하고 싶습니다.
              </p>

              <p className="text-muted-foreground/50 text-sm text-right mt-8 tracking-wide">
                — 문장 정원사, 바비 차영경
              </p>

              <div className="pt-6 border-t border-border/50">
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground font-medium">함께 하는 일</span>
                  <br />
                  손글씨 커뮤니티 · 북클럽 · 명상과 레이키 수련 · 작가
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
