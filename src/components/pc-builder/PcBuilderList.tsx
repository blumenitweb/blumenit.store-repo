import React from "react";
import Card from "@component/Card";
import Container from "@component/Container";
import FlexBox from "@component/FlexBox";
import Icon from "@component/icon/Icon";
import { Paragraph } from "@component/Typography";
import Grid from "@component/grid/Grid";
import { Header, Header2, HeaderButton, HeaderButton1 } from './PcBuilderStyling'
import { pcBuilderList } from "./data";
 
const PcBuilderList: React.FC = () => {



    return (
        <Container justifyContent="center" display="flex">

            <Card width="70%">
                <Header>
                    <Grid container spacing={4}>
                        <Grid item lg={5} md={5} sm={12}>
                            <Paragraph fontSize={22}>My Save PC Builds</Paragraph>
                            <Paragraph>22 Oct 2022</Paragraph>

                        </Grid>
                        <Grid item lg={7} md={7} sm={12}>
                            <div>
                                <HeaderButton>Share Link</HeaderButton>
                                <HeaderButton>Open In PC Builder</HeaderButton>
                                <HeaderButton>Add to Cart</HeaderButton>
                                <HeaderButton1><Icon className="chooseButton1" padding={2} size="20px" style={{
                                    color: "#DF5A1B",
                                    backgroundColor: "#FEE5DA",
                                    borderRadius: "6px",
                                }}>delete</Icon></HeaderButton1>
                            </div>

                        </Grid>
                    </Grid>
                </Header>

                <Header2>
                    <Paragraph mb={3} pl={3} color="#ffff" bg="#1CAB8F">Corde Components</Paragraph>
                    <>
                        <Grid style={{ marginTop: "10px" }} container spacing={4}>
                            <Grid item lg={10} md={12} sm={12} xs={12}>
                                <Grid container spacing={4}>
                                    <Grid item lg={1.5} md={2} sm={3}>
                                        <img src="/assets/images/pc-builder/core.bmp" />
                                    </Grid>
                                    <Grid item lg={10.5} md={10} sm={9}>
                                        <div style={{ paddingRight: "40px"}}>
                                            <Paragraph>CPU*</Paragraph>
                                            <FlexBox justifyContent="space-between">
                                                <Paragraph width="70%" m={1}>Gigabyte B560M DS3H AC Intel 10th and 11th Gen Micro ATX Motherboard</Paragraph>

                                            </FlexBox>
                                        </div>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item lg={2} md={2} sm={3}>
                                 
                            </Grid>
                        </Grid>
                        <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
                    </>

                    <>
                        <Grid style={{ marginTop: "10px" }} container spacing={4}>
                            <Grid item lg={10} md={12} sm={12} xs={12}>
                                <Grid container spacing={4}>
                                    <Grid item lg={1.5} md={2} sm={3}>
                                        <img src="/assets/images/pc-builder/cpu.bmp" />
                                    </Grid>
                                    <Grid item lg={10.5} md={10} sm={9}>
                                        <div style={{ paddingRight: "40px" }}>
                                            <Paragraph>CPU*</Paragraph>
                                            <FlexBox justifyContent="space-between">
                                                <Paragraph width="70%" m={1}>Gigabyte B560M DS3H AC Intel 10th and 11th Gen Micro ATX Motherboard</Paragraph>

                                            </FlexBox>
                                        </div>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item lg={2} md={2} sm={3}>
                       

                            </Grid>
                        </Grid>
                        <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
                    </>

                    <>
                        <Grid style={{ marginTop: "10px" }} container spacing={4}>
                            <Grid item lg={10} md={12} sm={12} xs={12}>
                                <Grid container spacing={4}>
                                    <Grid item lg={1.5} md={2} sm={3}>
                                        <img src="/assets/images/pc-builder/ram1.bmp" />
                                    </Grid>
                                    <Grid item lg={10.5} md={10} sm={9}>
                                        <div style={{ paddingRight: "40px"}}>
                                            <Paragraph>CPU*</Paragraph>
                                            <FlexBox justifyContent="space-between">
                                                <Paragraph width="70%" m={1}>PNY XLR8 Gaming EPIC-X RGB 8GB DDR4 3200MHz Desktop RAM</Paragraph>

                                            </FlexBox>
                                        </div>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item lg={2} md={2} sm={3}>
                                

                            </Grid>
                        </Grid>
                        <Paragraph padding={2} borderBottom="1px solid #E2E5EC"></Paragraph>
                    </>



                </Header2>


                <Header2>
                    {pcBuilderList.map((pc) => (
                        <>
                            <Grid style={{ marginTop: "10px" }} container spacing={4}>
                                <Grid item lg={10} md={12} xs={12} sm={12}>
                                    <Grid container spacing={4}>
                                        <Grid item lg={1.5} md={2} xs={4}>
                                            <button className="chooseButton" style={{ border: "none" }}><Icon size="35px" style={{
                                                color: "#707B9B",
                                                marginLeft: "10px"
                                            }}>{pc.icon}</Icon></button>
                                        </Grid>
                                        <Grid item lg={10.5} md={9} xs={8}>
                                            <div style={{ paddingRight: "40px" }}>
                                                <Paragraph>{pc.name}</Paragraph>
                                                <Paragraph borderBottom="10px solid #E2E5EC"></Paragraph>
                                            </div>
                                        </Grid>
                                    </Grid>
                                </Grid>
                                <Grid item lg={2} md={3} xs={4}>
                                    
                                </Grid>
                            </Grid>
                         </>



                    ))}

                </Header2>


                <Header>
                    <Paragraph mb={3} pl={3} color="#ffff" bg="#1CAB8F">Peripherals & Others</Paragraph>
                    {pcBuilderList.map((pc) => (
                        <>
                            <Grid style={{ marginTop: "10px" }} container spacing={4}>
                                <Grid item lg={10}  md={12} xs={12} sm={12}>
                                    <Grid container spacing={4}>
                                        <Grid item lg={1.5} md={2} xs={4}>
                                            <button className="chooseButton1" style={{ border: "none" }}><Icon size="35px" style={{
                                                color: "#707B9B",
                                                marginLeft: "10px"
                                            }}>{pc.icon}</Icon></button>
                                        </Grid>
                                        <Grid item lg={10.5} md={9} xs={8}>
                                            <div style={{ paddingRight: "40px" }}>
                                                <Paragraph>{pc.name}</Paragraph>
                                                <Paragraph borderBottom="10px solid #E2E5EC"></Paragraph>
                                            </div>
                                        </Grid>
                                    </Grid>
                                </Grid>
                                <Grid item lg={2} md={3} xs={4}>
                                     
                                </Grid>
                            </Grid>
                         </>



                    ))}
                </Header>

            </Card>
        </Container>


    );
};


export default PcBuilderList;
