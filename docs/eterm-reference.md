# ETERM 指令体系参考资料

> 依据中国航信官方手册整理，用于支撑 SkyTerm 的指令词典与离线剧本。
> 来源目录：`.dsh/library/`（订座 / 离港 / 海外离港）。

## 1. 三大体系

ETERM 并不是单一指令集，而是**三套相互关联但各自独立的系统**：

| 体系 | 系统名 | 用途 | 前端形态 |
|---|---|---|---|
| 订座（RES） | 中国民航航空公司系统 | 航班查询、PNR 订座、出票、里程、信箱 | 黑屏终端 |
| 离港（DCS） | 中国航信离港系统 | 航班初始化、值机、登机、配载平衡、关闭发报 | 黑屏终端 |
| 海外离港 | Angel Lite IP | 海外站点值机（CKI）+ 登机（GATE） | 图形化前端，直连离港主机 |

**关键结论**：订座与离港是**两套不同的主机与指令集**，工作号/终端号/部门号也是分开的。海外离港（Angel Lite IP）本质上仍是离港主机，只是把值机/登机 GUI 化了，背后指令与 DCS 一致。这印证了 SkyTerm 的架构：协议层可同时连接订座主机与离港主机，指令词典需按 domain 区分。

## 2. 订座系统（RES）指令分类

| 分类 | 指令 |
|---|---|
| 系统/工作区 | `$$OPEN` `DA` `SI` `AN` `AO` `AI` `SO` |
| 航班查询 | `SK` `DS` `AV` `AV:RA` `FV` `IT` `FF` `DSG` `FD` |
| PNR 创建 | `NM` `SS` `SD` `SA` `SN` `CT` `TK` `SSR` `OSI` `RMK` `MA` `OP` `BA` |
| PNR 操作 | `RT` `RTC` `RTN` `RT:Ux` `RT:A` `CS` `ES` `SP` `GN` `XE` |
| 机上座位 | `ASR` `ADM` |
| 出票/运价 | `DETR` `DETN` `PAT` `FC` `FN` `FP` `ET` `TKTL` `TRFD` `RFND` |
| 里程兑换 | `FAM` `FGS` `FRP` `FXE` `FRB` `FPS` `FPW` |
| 信箱 | `QT` `QS` `QD` `QN` `QR` `QC` `QE`（分类 KK/TL/SC/SR/RP/GQ） |
| 公用信息 | `GI` `HELP` |

## 3. 离港系统（DCS）指令分类

| 分类 | 指令 |
|---|---|
| 基本/工作区 | `DA` `SI` `AN` `AO` `AI` `SO` `PG` `PF` `PN` `PB` `PL` `MW` `CD` `CNTD` `CO` `TIME` `ACRT` `HELP` |
| 建立计划航班 | `EX` `CND` `SEI` `SEM` `BF:T` `SFL` `BP:R` `AFL` `FI` `FU` `FDC` `FDU` `CSD` `CSM` |
| 准备值机 | `IF` `MB` `MD` `FT` `SY` `DFL` `SE` `BS` `SU` `RS` `BT` `AL` `JCS#` `JCR#` `PA#` `RA` `GS` `HL` `SL` `ID` `HO` `PO` `POC` `RK` `CFL` |
| 办理值机 | `PD` `RL` `RN` `FB` `FSN` `PR` `ETKD` `PA` `PU` `PW` `SBY` `SB` `JC` `AC` |
| 关闭/发报 | `CI` `CCL` `CC` `LR` `JL` `MSG` |
| 特殊/统计 | `MBP` `MBA` `AEC` `REA` `BR` `BRC` `BRN` `JFL` `ACPT` `ACL` `JB` `FSD` `DIL` `AIL` `CSTD` `CSBD` `CSFD` |
| 配载平衡（LDP） | `LCFD` `LCFU` `LFFD` `LFFU` `LODD` `LODU` `LPAD` `LPAU` `LPDD` `LFSD` `LLSP` `LAID` `LAIU` `LLPM` `LLDM` `LCPM` `LUCM` `LDSP` `LLAF` `LADD` `LDPD` `LLOG` |
| 护照校验 APP | `JAPP` `CWD` `CWI` `CWW` `BAB` `BAS` |

## 4. 危险指令（在线模式二次确认）

- 订座：`XE`（取消航段）、`TRFD`（退票）、`RFND`（退款）、`FXE`/`FRB`（里程交易取消）
- 离港：`PW`（删除旅客记录）、`DFL`（删除航班初始化）、`CC`（最后关闭）、`LFSD`（航班关闭）、`LPAU`（修改业载）

## 5. 海外离港（Angel Lite IP）要点

- 直连航信离港主机，单机 PC 运行。
- 两个模块：**CKI 值机**（旅客提取、值机/取消、联程接收、URES、API/APP 校验、行李、特服、座位图）、**GATE 登机**（扫描登机牌登机、手工登机/拉下、旅客拦截、座位图、统计报表）。
- 支持外设：ATB 登机牌打印机、BTP 行李牌打印机、BGR/BCR 登机牌扫描、OCR 护照阅读器、MSR 磁条扫描器。
- 旅客提取维度：姓名（精确/模糊）、座位号、PNR、登机号、舱位、证件号、ET 票号、行李号、候补号、类别（VIP/INF/UM/CHD/URES/NREC/SBY/GRI/FF/BN/BAG/Inbound/Outbound/EDI/FOID/ET/PSPT/WEB/CUSS）、值机状态（ALL/ACC/NACC）。
- 登机控制：柜台开始/暂停登机、全部登机/拉下、换座提醒、婴儿先于成人登机提醒。

## 6. 参考资料清单

| 目录 | 文件 | 内容 |
|---|---|---|
| 订座 | 中国民航航空公司系统订座手册新.pdf | 订座系统全部指令（207 页） |
| 离港 | 最新-中国航信离港系统操作手册——指令功能介绍.pdf | 离港系统全部指令（151 页） |
| 离港 | 最新-中国航信离港系统操作手册 - 常见问题处理及日常操作流程.pdf | 值机/控制/配载故障处理（188 页） |
| 海外离港 | 海外离港AngleCki.pdf | 海外图形化前端 CKI 值机模块（63 页） |
| 海外离港 | 海外离港AnlgeGAI登机口.pdf | 海外图形化前端 GATE 登机模块（20 页） |
