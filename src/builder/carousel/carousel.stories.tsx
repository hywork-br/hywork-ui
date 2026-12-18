import type { Meta, StoryObj } from "@storybook/react-vite";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./index";

const meta = { title: "Builder/Carousel", component: Carousel } satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj<typeof meta>;

const slides = ["Aniversariantes", "Novos colaboradores", "Tempo de casa", "Campanhas"];

/** Setas sobre o conteúdo, indicador embaixo (opção A). */
export const Padrao: Story = {
  render: () => (
    <Carousel className="w-96">
      <CarouselContent>
        {slides.map((s) => (
          <CarouselItem key={s}>
            <div className="flex h-28 items-center justify-center rounded-2xl bg-primary-50 text-sm font-medium">{s}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

/** Dois ou mais slides por vez; o indicador conta as páginas. */
export const VariosPorVez: Story = {
  render: () => (
    <Carousel className="w-[520px]" opts={{ align: "start" }}>
      <CarouselContent>
        {slides.map((s) => (
          <CarouselItem key={s} className="basis-1/2">
            <div className="flex h-28 items-center justify-center rounded-2xl bg-gray-100 text-sm font-medium">{s}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

/** Um slide só: sem indicador. */
export const UmSlide: Story = {
  render: () => (
    <Carousel className="w-96">
      <CarouselContent>
        <CarouselItem>
          <div className="flex h-28 items-center justify-center rounded-2xl bg-primary-50 text-sm font-medium">Único</div>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  ),
};
