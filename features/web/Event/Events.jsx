import { Container } from "@/components/ui/Container";
import { stories, STORIES_VIEW } from "@/utils/data/Events";
import EventsCart from "./EventsCart";

const Events = ({ title = "events" }) => {
  const cardsDisplay =
    title === STORIES_VIEW.STORIES ? stories.length : STORIES_VIEW.CARD_DISPLAY;
  return (
    <Container className="events md:max-w-2xl lg:max-w-4xl">
      <h2 className="text-center text-secondary text-lg lg:text-xl font-bold mb-6 md:mb-8 lg:mb-10 pt-4 capitalize">
        {title}
      </h2>
      <EventsCart cardsDisplay={cardsDisplay} stories={stories} />
    </Container>
  );
};
export default Events;
