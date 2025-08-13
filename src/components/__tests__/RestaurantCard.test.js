import { render, screen } from "@testing-library/react";
import RestaurantCard, { withOfferLabel } from "../RestaurantCard";
import MOCK_DATA from "../mocks/RestaurantCardMock.json";
import "@testing-library/jest-dom";

test("Should render RestaurantCard component with props data", () => {
  render(<RestaurantCard resData={MOCK_DATA} />);
  const name = screen.getByText("Pizza Hut");
  expect(name).toBeInTheDocument();
});

test("Should render RestaurantCard component with Promoted Label", () => {
  const RestaurantWithOffer = withOfferLabel(RestaurantCard);
  render(<RestaurantWithOffer resData={MOCK_DATA} />);
  const promoted = screen.getByText("Promoted");
  expect(promoted).toBeInTheDocument();
});
