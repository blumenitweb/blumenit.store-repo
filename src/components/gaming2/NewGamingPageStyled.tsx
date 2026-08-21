import styled from "styled-components";

export const StyledGaming2Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  z-index: 0;
  margin: 0;
  padding: 0;
`;

export const VideoBackgroundWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
  display: block;
  margin: 0;
  padding: 0;

  video {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    object-fit: cover;
    background-color: #000;
    display: block;
  }
`;

export const CategoryDropdownWrapper = styled.div`
  position: fixed;
  top: 35%;
  right: 2rem;
  transform: translateY(-50%);
  z-index: 10;
  width: 280px;

  @media (max-width: 768px) {
    top: 32%;
    right: 1rem;
    width: 250px;
  }

  @media (max-width: 576px) {
    width: 100%;
    max-width: 220px;
  }
`;

export const GlassmorphicDropdown = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 15px;
  padding: 1rem;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  transition: all 0.3s ease;
  overflow: hidden;       

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.35);
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.5);
  }

  &:focus-within {
    background: rgba(255, 255, 255, 0.25);
    border: 1px solid rgba(255, 255, 255, 0.4);
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.6);
  }
`;

export const DropdownLabel = styled.label`
  display: block;
  color: white;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 576px) {
    font-size: 12px;
  }
`;

export const StyledSelectWrapper = styled.div`
  .react-select__control {
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.25) !important;
    border-radius: 10px !important;
    color: white !important;
    cursor: pointer;
    transition: all 0.3s ease;
    min-height: 40px !important;

    &:hover {
      background: rgba(255, 255, 255, 0.15) !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
    }

    &:focus-within {
      background: rgba(255, 255, 255, 0.2) !important;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.3) !important;
    }
  }

  .react-select__placeholder {
    color: rgba(255, 255, 255, 0.7) !important;
    font-size: 13px !important;
  }

  .react-select__single-value {
    color: white !important;
    font-weight: 500 !important;
    font-size: 13px !important;
  }

  .react-select__input input {
    color: white !important;

    &::placeholder {
      color: rgba(255, 255, 255, 0.7) !important;
    }
  }

  .react-select__menu {
    background: rgba(15, 23, 42, 0.95) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 10px !important;
    box-shadow: 0 8px 32px rgba(31, 38, 135, 0.3) !important;
    margin-top: 5px;
    overflow: visible !important;
  }

  .react-select__menu-list {
    padding: 0.5rem 0 !important;
    max-height: 300px !important;
    overflow-y: auto !important;

    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 10px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 10px;

      &:hover {
        background: rgba(255, 255, 255, 0.3);
      }
    }
  }

  .react-select__option {
    background: transparent !important;
    color: white !important;
    padding: 0.75rem 1rem !important;
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 5px;
    margin: 0 0.5rem;
    font-size: 13px !important;

    &:hover {
      background: rgba(255, 255, 255, 0.15) !important;
    }

    &.react-select__option--is-selected {
      background: rgba(30, 153, 248, 0.3) !important;
      color: #1e99f8 !important;
      font-weight: 600;
    }

    &.react-select__option--is-focused {
      background: rgba(255, 255, 255, 0.1) !important;
    }
  }

  .react-select__indicator-separator {
    background: rgba(255, 255, 255, 0.2) !important;
  }

  .react-select__indicator {
    color: rgba(255, 255, 255, 0.7) !important;

    &:hover {
      color: white !important;
    }
  }

  .react-select__dropdown-indicator {
    padding-right: 0.5rem !important;
  }

  .react-select__clear-indicator {
    color: rgba(255, 255, 255, 0.5) !important;
    padding-right: 0.5rem !important;

    &:hover {
      color: white !important;
    }
  }
`;




export const HomeBtnWrapper = styled.div`
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  z-index: 10;

  @media (max-width: 768px) {
    right: 1rem;
    bottom: 2rem;
  }

  @media (max-width: 576px) {
    right: 0.75rem;
    bottom: 1.5rem;
  }
`;

export const HomeButton = styled.button`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);

  &:hover {
    background: rgba(255, 255, 255, 0.28);
    transform: scale(1.08);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.96);
  }

  @media (max-width: 768px) {
    width: 46px;
    height: 46px;
    font-size: 20px;
  }

  @media (max-width: 576px) {
    width: 42px;
    height: 42px;
    font-size: 18px;
  }
`;

export const ScrollableCategoryList = styled.div`
  max-height: 240px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-x: hidden;  

  &::-webkit-scrollbar { width: 5px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 10px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.35);
  }
`;

export const CategoryItem = styled.div<{ $active?: boolean }>`
  padding: 10px 13px;
  border-radius: 10px;
  background: ${({ $active }) =>
    $active ? "rgba(30, 153, 248, 0.25)" : "rgba(255, 255, 255, 0.07)"};
  border: 1px solid ${({ $active }) =>
    $active ? "rgba(30, 153, 248, 0.5)" : "rgba(255, 255, 255, 0.1)"};
  color: ${({ $active }) => ($active ? "#5bbfff" : "rgba(255, 255, 255, 0.9)")};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
  user-select: none;

  &:hover {
    background: rgba(30, 153, 248, 0.2);
    border-color: rgba(30, 153, 248, 0.4);
    color: #7ecfff;
    transform: translateX(3px);
  }

  @media (max-width: 576px) {
    font-size: 12px;
    padding: 9px 11px;
  }
`;