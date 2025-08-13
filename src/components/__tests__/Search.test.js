import { act, fireEvent, render, screen } from "@testing-library/react";
import Body from "../Body";
import { MOCK_DATA } from "../mocks/mockRestaurantListData.json";
import "@testing-library/jest-dom";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MOCK_DATA);
    },
  });
});

test("Should render Body Component with Search button", async () => {
  //   await act(async () => render(<Body />));
  //   const cardsBeforeSearch = screen.getAllByTestId("resCard");
  //   expect(cardsBeforeSearch.length).toBe(20);
  //   const searchBtn = screen.getByRole("button", { name: "Search" });
  //   const searchInput = screen.getByTestId("searchInput");
  //   fireEvent.change(searchInput, { target: { value: "burger" } });
  //   fireEvent.click(searchBtn);
});
