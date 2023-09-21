import * as React from "react";
import "./banner.css";

export interface BannerProps {
  image?: string;
  align?: string;
  children?: JSX.Element | JSX.Element[];
}

class Banner extends React.Component<BannerProps> {
  render() {
    const { image = "./default.jpg", align = "bottom" } = this.props;

    const bannerObj: any = {
      backgroundImage: 'url("' + image + '")',
      alignItems: "center",
      justifyContent: align === "center" ? "center" : "",
    };

    const fillerObj = {
      order: align === "bottom" ? 0 : 1,
      flex: align === "center" ? 0 : 2,
      display: align === "center" ? "none" : "",
    };

    const greetingObj = {
      order: align === "bottom" ? 2 : 1,
      flex: align === "center" ? 0 : 1,
    };

    return (
      <div data-banner style={bannerObj}>
        <div data-banner-filler style={fillerObj} />
        <div data-banner-greeting style={greetingObj}>
          {this.props.children}
        </div>
      </div>
    );
  }
}

export default Banner;
