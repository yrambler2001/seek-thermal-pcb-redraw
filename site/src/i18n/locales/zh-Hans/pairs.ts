/**
 * Namespace `pairs`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/pairs.ts (its comments' meaning
 * kept): the pair maps' own sentences on a pair's page, keyed by pair id. When the English changes, update the
 * translation. Kept as they are: board ids, references and pins, net names, signal and bus names (SPI, SSP0, BOOT0),
 * LDO, the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = 电路板 Compact_PN_297_REV_2 的拆分版本：Compact_PN_297_REV_2 上带 18 个焊盘的芯片区块移到了传感器板上。",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "带 18 个焊盘的芯片使用 SPI 通信（P3 的偶数排）；P3 的奇数排（304 相机总线）在 S206_32FPS 上悬空。",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 在 S206_32FPS 上悬空（其网络 P3_7 只有一个焊盘）；Mosaic_PCB604_REV_B 的 J3.17 为 GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = 电路板 Compact_PN_297_REV_2 的拆分版本：Compact_PN_297_REV_2 上带 18 个焊盘的芯片区块移到了传感器板上。",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "带 18 个焊盘的芯片使用 SPI 通信（P3 的偶数排）；P3 的奇数排（304 相机总线）在 S206_8FPS 上悬空。",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 在 S206_8FPS 上悬空（其网络 P3_7 只有一个焊盘）；Mosaic_PCB604_REV_B 的 J3.17 为 GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = 电路板 Compact_Pro_PN_714_REV_D 的拆分版本：Compact_Pro_PN_714_REV_D 上带 23 个焊盘的芯片区块移到了传感器板上。",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS 将 P3.4 / 6 / 10 / 14 接地：与它配合时，Mosaic_PCB604_REV_B 的 SSP0 线 MOSI、SCLK、SCT_NSS、MISO 都接在 GND 上。",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "S304_18FPS 的 GND 与 Mosaic_PCB604_REV_B 的 MOSI（U2 K1）相连：插合期间保持低电平",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "S304_18FPS 的 GND 与 Mosaic_PCB604_REV_B 的 SCLK（U2 A8 + J1）相连：保持低电平",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "S304_18FPS 的 GND 与 Mosaic_PCB604_REV_B 的 SCT_NSS（U2 A10 + J2）相连：保持低电平",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "S304_18FPS 的 GND 与 Mosaic_PCB604_REV_B 的 MISO（经 R2 接到 U2 K2，BOOT0）相连：保持低电平",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = 电路板 Compact_Pro_PN_714_REV_D 的拆分版本：Compact_Pro_PN_714_REV_D 上带 23 个焊盘的芯片区块移到了传感器板上。",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = 电路板 Compact_Pro_PN_714_REV_D 的拆分版本：Compact_Pro_PN_714_REV_D 上带 23 个焊盘的芯片区块移到了传感器板上。",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "S304_Nano_27FPS 上没有 LDO：P3.22 将 Nano_PCB5070_REV_8 的 +2V8（J3.4）直接送到芯片的电源轨（R2）。",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "两端均悬空：FPA_EN 在 S304_Nano_27FPS 上未使用（无 LDO），Nano_PCB5070_REV_8 的 J3.14 没有网络",
} satisfies Translation<"pairs", "zh-Hans">;
