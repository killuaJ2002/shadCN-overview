import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
const AccordPage = () => {
  const faq = [
    {
      question: "Are you single?",
      answer: "yes",
    },
    {
      question: "How old are you?",
      answer: "20",
    },
    {
      question: "Do you smoke",
      answer: "No",
    },
    {
      question: "When do you go to sleep?",
      answer: "at 12 am",
    },
  ];
  return (
    <div className="flex justify-center items-center">
      <main className="w-[500px] p-4">
        {faq.map((i) => (
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>{i.question}</AccordionTrigger>
              <AccordionContent>{i.answer}</AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </main>
    </div>
  );
};

export default AccordPage;
