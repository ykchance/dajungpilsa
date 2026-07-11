import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "다정필사는 어떤 분께 잘 맞나요?",
    answer: `다정필사는
글을 잘 쓰고 싶은 분보다,
자기 마음을 다정하게 만나고 싶은 분께 잘 맞습니다.

필사 경험이 없어도,
혼자여도 괜찮습니다.`
  },
  {
    question: "글을 잘 못 써도 참여할 수 있나요?",
    answer: `네. 다정필사에는
'잘 쓴 문장'의 기준이 없습니다.

틀려도 괜찮고,
멈춰도 괜찮습니다.
지금의 마음을 적는 것이면 충분합니다.`
  },
  {
    question: "혼자 참여해도 괜찮을까요?",
    answer: `물론입니다.
대부분의 분들이 혼자 참여하시고,
다정필사는 혼자를 존중하는 공동체입니다.`
  },
  {
    question: "다정필사는 글쓰기 수업과 무엇이 다른가요?",
    answer: `다정필사는 기술을 배우는 수업이 아니라,
손으로 쓰는 시간을 통해
삶의 리듬을 정돈하는 의식에 가깝습니다.

결과보다 과정,
속도보다 호흡을 중요하게 여깁니다.`
  },
  {
    question: "어떤 방식으로 진행되나요?",
    answer: `온라인에서는 매일
자신과의 다정한 시간을 기록하고 공유합니다.

오프라인 모임은 선택적으로 참여하며,
워크숍을 통해
문장과 책을 매개로 교류합니다.`
  },
  {
    question: "참여하면 어떤 변화를 기대할 수 있나요?",
    answer: `자기 자신에게 건네는 말이
조금 더 다정해질 수 있습니다.

또한 책과 사색을 사랑하는 사람들의
조용한 공동체를 경험하실 수 있습니다.`
  },
  {
    question: "깊은 소통은 어디에서 이루어지나요?",
    answer: `다정필사의 깊은 소통과 나눔은
참여 멤버들만의 비공개 공간에서 이어집니다.

홈페이지는
다정필사의 철학과 기록을
조용히 안내하는 자리입니다.`
  }
];

export const FAQSection = () => {
  return (
    <section id="faq" className="bg-paper py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          
          {/* Section Title */}
          <div className="text-center mb-16 md:mb-20 opacity-0 animate-fade-in">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              자주 묻는 질문
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              다정필사에 대해, 천천히 알려드릴게요.
            </p>
          </div>

          {/* FAQ Accordion - Mobile optimized */}
          <Accordion type="single" collapsible className="space-y-6 md:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border-none opacity-0 animate-fade-in group/item"
                style={{ animationDelay: `${0.2 + index * 0.08}s` }}
              >
                <AccordionTrigger className="font-serif text-base md:text-lg text-foreground py-4 md:py-5 px-0 hover:no-underline group [&>svg]:hidden text-left">
                  <span className="pr-4 leading-relaxed">{faq.question}</span>
                  <span className="text-muted-foreground/40 text-xs md:text-sm font-sans transition-transform duration-500 ease-out group-data-[state=open]:rotate-45 flex-shrink-0">
                    +
                  </span>
                </AccordionTrigger>
                <AccordionContent className="overflow-hidden">
                  <div className="bg-muted/30 rounded-sm px-4 py-4 md:px-5 md:py-5 mt-3 md:mt-4 mb-2">
                    <p className="text-muted-foreground text-sm md:text-base whitespace-pre-line leading-[1.65] md:leading-relaxed [&>*]:mb-3 [&>*:last-child]:mb-0">
                      {faq.answer.split('\n\n').map((paragraph, i) => (
                        <span key={i} className="block mb-3 last:mb-0">
                          {paragraph}
                        </span>
                      ))}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

        </div>
      </div>
    </section>
  );
};