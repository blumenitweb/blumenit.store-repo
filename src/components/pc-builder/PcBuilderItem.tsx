import React, { useState } from "react";
import Card from "@component/Card";
import Container from "@component/Container";
import FlexBox from "@component/FlexBox";
import Icon from "@component/icon/Icon";
import Link from "next/link";
import Image from "@component/Image";
import { Paragraph } from "@component/Typography";
import CheckBox from "@component/CheckBox";
import Grid from "@component/grid/Grid";
import { Header, Header2, HeaderIcon } from './PcBuilderStyling'
import { pcBuilderList, pcBuilderItem } from "./data";
import { SemiSpan } from "@component/Typography";
const PcBuilderItem: React.FC = () => {

    const [showResults, setShowResults] = useState(false)

    const onClick = () => setShowResults(true)


    return (
        <Container justifyContent="center" display="flex">

            <Card width="70%">
                <Header>
                    <Grid container spacing={4}>
                        <Grid item lg={6} md={6} sm={12}>
                            <Link href="/">
                                <a>
                                    <Image src="/assets/images/header_logo.png" alt="logo" />
                                </a>
                            </Link>
                        </Grid>
                        <Grid item lg={6} md={6} sm={12}>
                            <FlexBox style={{ float: "right" }}>
                                <HeaderIcon className="chooseButton1">
                                    <Icon size="25px" style={{
                                        color: "#F26623",
                                        marginLeft: "25px"
                                    }}>pcCart</Icon>
                                    <Paragraph fontSize={13}>Add to Cart</Paragraph>

                                </HeaderIcon>
                                <HeaderIcon className="chooseButton1">
                                    <Icon size="25px" style={{
                                        color: "#F26623",
                                        marginLeft: "10px"
                                    }}>save</Icon>
                                    <Paragraph fontSize={13}>Save PC</Paragraph>

                                </HeaderIcon>
                                <HeaderIcon className="chooseButton1">
                                    <Icon size="25px" style={{
                                        color: "#F26623",
                                        marginLeft: "8px"
                                    }}>prints</Icon>
                                    <Paragraph fontSize={13}>Print</Paragraph>

                                </HeaderIcon>
                                <HeaderIcon className="chooseButton1">
                                    <Icon size="25px" style={{
                                        color: "#F26623",
                                        marginLeft: "20px"
                                    }}>screnshot</Icon>
                                    <Paragraph fontSize={13}>ScreenShot</Paragraph>

                                </HeaderIcon>
                            </FlexBox>

                        </Grid>
                    </Grid>
                </Header>
                <Paragraph borderBottom="2px solid #ECEDF1"></Paragraph>
                <Header>
                    <Grid container spacing={4}>
                        <Grid item lg={8} md={8} xs={12}>
                            <Paragraph mt={3} color="#234A9B" >PC Builder - Build Your Own Computer - Blumen IT</Paragraph>
                            <FlexBox>
                                <CheckBox onClick={onClick}
                                />
                                Hide Unconfigured Components
                            </FlexBox>
                        </Grid>
                        <Grid item lg={4} md={4} xs={12}>
                            <Grid container spacing={4}>
                                <Grid item lg={6} md={6} xs={12}>
                                    <Paragraph mt={3} textAlign="center">Total Amount</Paragraph>

                                </Grid>
                                <Grid item lg={6} md={6} xs={12}>
                                    <Paragraph className="chooseButton1" padding={2} borderRadius={4} textAlign="center" color="#ffff" bg="#234A9B">
                                        AED 1376.90 <br />
                                        <span style={{ fontSize: "12px" }}>
                                            4 items
                                        </span>
                                    </Paragraph>
                                    <Paragraph className="chooseButton1" mt={3} color="#234A9B" padding={2} borderRadius={4} textAlign="center" border="2px solid #234A9B">
                                        Get a Quote
                                    </Paragraph>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </Header>


                {showResults ?
                    (
                        <>
                        
                        </>
                    ) : (
                        <>
                            <Header2>
                                <Paragraph mb={3} pl={3} color="#ffff" bg="#1CAB8F">Core Components</Paragraph>
                                {pcBuilderItem.map((item) => (
                                    <>
                                        <Grid style={{ marginTop: "10px" }} container spacing={4}>
                                            <Grid item lg={10} md={10} sm={9}>
                                                <Grid container spacing={4}>
                                                    <Grid item lg={1.5} md={2} sm={3}>
                                                        <img src={item.image} />
                                                    </Grid>
                                                    <Grid item lg={10.5} md={10} sm={9}>
                                                        <div style={{ paddingRight: "40px", borderRight: "1px solid lightGray" }}>
                                                            <Paragraph>{item.name}</Paragraph>
                                                            <FlexBox justifyContent="space-between">
                                                                <Paragraph width="70%" m={1}>{item.description}</Paragraph>
                                                                <Paragraph>AED <SemiSpan color="#000000" fontSize={16} fontWeight={800}>{item.price}</SemiSpan></Paragraph>

                                                            </FlexBox>
                                                        </div>
                                                    </Grid>
                                                </Grid>
                                            </Grid>
                                            <Grid item lg={2} md={2} sm={3}>
                                                <FlexBox mt={2} justifyContent="space-around">
                                                    <Icon padding={1} size="20px" style={{
                                                        color: "#DF5A1B",
                                                        backgroundColor: "#FEE5DA",
                                                        borderRadius: "6px",
                                                        marginLeft: "10px"
                                                    }}>delete</Icon>



                                                    <Icon padding={1} size="20px" style={{
                                                        color: "#DF5A1B",
                                                        backgroundColor: "#FEE5DA",
                                                        borderRadius: "6px",
                                                        marginLeft: "10px"
                                                    }}>choose</Icon>
                                                </FlexBox>

                                            </Grid>
                                        </Grid>
                                        <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
                                    </>
                                ))}
                            </Header2>

                            <Header2>
                                {pcBuilderList.map((pc) => (
                                    <>
                                        <Grid style={{ marginTop: "10px" }} container spacing={4}>
                                            <Grid item lg={10} md={9} xs={8}>
                                                <Grid container spacing={4}>
                                                    <Grid item lg={1.5} md={2} xs={4}>
                                                        <button className="chooseButton" style={{ border: "none" }}><Icon size="35px" style={{
                                                            color: "#707B9B",
                                                            marginLeft: "10px"
                                                        }}>{pc.icon}</Icon></button>
                                                    </Grid>
                                                    <Grid item lg={10.5} md={9} xs={8}>
                                                        <div style={{ paddingRight: "40px", borderRight: "1px solid lightGray" }}>
                                                            <Paragraph>{pc.name}</Paragraph>
                                                            <Paragraph borderBottom="10px solid #E2E5EC"></Paragraph>
                                                        </div>
                                                    </Grid>
                                                </Grid>
                                            </Grid>
                                            <Grid item lg={2} md={3} xs={4}>
                                                <Paragraph className="chooseButton" color="#234A9B" padding={2} borderRadius={4} textAlign="center" border="2px solid #234A9B">
                                                    Choose
                                                </Paragraph>
                                            </Grid>
                                        </Grid>
                                        <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
                                    </>
                                ))}

                            </Header2>

 
                        </>
                    )
                }
            </Card>
        </Container>
    );
};


export default PcBuilderItem;
