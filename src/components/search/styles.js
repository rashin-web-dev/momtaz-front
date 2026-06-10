import styled, { css, keyframes } from "styled-components";
import SearchIcon from "./icons/search";
import ArrowRightIcon from "./icons/arrowRight";

export const Container = styled.div`
  position: relative;
  width: 35px;
  height: 35px;
  box-sizing: border-box;
  border-radius: 50px;
  border: 2px solid #BF953F;
  padding: 5px;
  /* background: #264247; */
  transition: width 0.25s ease, border 0.25s ease;

  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  overflow: hidden;

    ${({ $hover }) =>
      $hover &&
      css`
      /* Use a fixed expanded width to avoid large percent-based jumps on first render */
      width: 220px;
      /* -webkit-box-shadow: 3px 3px 3px 3px #BF953F;
      box-shadow: 3px 3px 9px 3px #BF953F; */
      border: 2px solid #BF953F;

      @media (min-width: 768px) {
        width: 320px;
      }
    `}
`;

export const SearchInput = styled.input`
  position: absolute;
  top: 0;
  left: 0;
  height: 35px;
  line-height: 25px;
  outline: 0;
  border: 0;
  font-size: 1rem;
  border-radius: 1.25rem;
  padding: 0 20px;
  margin: 0;
  box-sizing: border-box;
  /* Animate the input width instead of toggling display to avoid layout jumps */
  width: ${(props) => (props.$showsearchinput ? "100%" : "0px")};
  opacity: ${(props) => (props.$showsearchinput ? 1 : 0)};
  pointer-events: ${(props) => (props.$showsearchinput ? "auto" : "none")};
  transition: width 0.22s ease, opacity 0.18s ease;
  -moz-appearance: none;
  -webkit-appearance: none;
  appearance: none;
  color: #264247;

`;

/** icons */
const fadeIn = keyframes`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`;

const IconCommonCss = css`
  height: 1.25rem;
  width: 1.25rem;
  fill: #BF953F;
  z-index: 10;
  animation: ${fadeIn} 2s linear;
`;

export const IconMagnifyingGlass = styled(SearchIcon)`
  ${IconCommonCss}
`;

export const IconRightArrow = styled(ArrowRightIcon)`
  ${IconCommonCss}
  align-self: flex-end;
  cursor: pointer;
  &:hover {
    fill: #264247;
  }
`;
