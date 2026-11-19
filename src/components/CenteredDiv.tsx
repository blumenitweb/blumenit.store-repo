import styled from "styled-components";

// Wraps the loading spinner that replaces the product grid while filters load.
// It sits inside <Grid container> (a flex row), so `flex: 1` makes it fill the
// space next to the filter sidebar (full width on mobile); without it the box
// shrinks to the 24px spinner and nothing gets centered.
// Kept out of home-1/Section1 so pages using it don't pull in the homepage
// hero section and its carousel JS/CSS.
export const CenteredDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 48px 0;
`;
