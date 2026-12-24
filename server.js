// server.ts
import express from "express";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { WebSocketServer } from "ws";

// server/roomManager.ts
import crypto from "crypto";

// src/data/playersArabJordan.ts
var ARAB_SAUDI_JORDAN = [
  // ================= SAUDI PRO LEAGUE (40) =================
  // GK (6)
  {
    id: "bounou",
    nameAr: "\u064A\u0627\u0633\u064A\u0646 \u0628\u0648\u0646\u0648",
    nameEn: "Yassine Bounou",
    wikiTitle: "Yassine Bounou",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 87,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0625\u0634\u0628\u064A\u0644\u064A\u0629",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 37,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0646\u0635\u0641 \u0646\u0647\u0627\u0626\u064A \u0627\u0644\u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0648\u062D\u0627\u0631\u0633 \u0627\u0644\u0647\u0644\u0627\u0644 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u062C\u0627\u0626\u0632\u0629 \u0632\u0627\u0645\u0648\u0631\u0627."
  },
  {
    id: "mendy-edouard",
    nameAr: "\u0625\u062F\u0648\u0627\u0631\u062F \u0645\u064A\u0646\u062F\u064A",
    nameEn: "\xC9douard Mendy",
    wikiTitle: "\xC9douard Mendy",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 83,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0646\u063A\u0627\u0644",
    nationalityCode: "SN",
    shirtNumber: 16,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0648\u0643\u0623\u0633 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0648\u062D\u0627\u0631\u0633 \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A \u0627\u0644\u0623\u0633\u0627\u0633\u064A."
  },
  {
    id: "bento",
    nameAr: "\u0628\u064A\u0646\u062A\u0648",
    nameEn: "Bento",
    wikiTitle: "Bento (footballer)",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0628\u0627\u0631\u0627\u0646\u0627\u064A\u0646\u0633\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 24,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0628\u0631\u0627\u0632\u064A\u0644\u064A \u062F\u0648\u0644\u064A \u0628\u0631\u062F\u0648\u062F \u0641\u0639\u0644 \u0645\u0645\u062A\u0627\u0632\u0629 \u0641\u064A \u0639\u0631\u064A\u0646 \u0627\u0644\u0646\u0635\u0631."
  },
  {
    id: "rajkovic",
    nameAr: "\u0628\u0631\u064A\u062F\u0631\u0627\u063A \u0631\u0627\u064A\u0643\u0648\u0641\u064A\u062A\u0634",
    nameEn: "Predrag Rajkovi\u0107",
    wikiTitle: "Predrag Rajkovi\u0107",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 81,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u0627\u064A\u0648\u0631\u0643\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0635\u0631\u0628\u064A\u0627",
    nationalityCode: "RS",
    shirtNumber: 1,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0635\u0631\u0628\u064A\u0627 \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0648\u062E\u0628\u0631\u0629 \u062C\u064A\u062F\u0629 \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A."
  },
  {
    id: "al-owais",
    nameAr: "\u0645\u062D\u0645\u062F \u0627\u0644\u0639\u0648\u064A\u0633",
    nameEn: "Mohammed Al-Owais",
    wikiTitle: "Mohammed Al-Owais",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 21,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0645\u0648\u0642\u0639\u0629 \u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0641\u064A \u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0642\u0637\u0631 2022."
  },
  {
    id: "casteels",
    nameAr: "\u0643\u0648\u064A\u0646 \u0643\u0627\u0633\u062A\u064A\u0644\u0633",
    nameEn: "Koen Casteels",
    wikiTitle: "Koen Casteels",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0642\u0627\u062F\u0633\u064A\u0629",
    previousClubAr: "\u0641\u0648\u0644\u0641\u0633\u0628\u0648\u0631\u063A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0628\u0644\u062C\u064A\u0643\u0627",
    nationalityCode: "BE",
    shirtNumber: 1,
    kitPrimary: "#C81E32",
    kitSecondary: "#E8C52E",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0628\u0644\u062C\u064A\u0643\u0627 \u0627\u0644\u062F\u0648\u0644\u064A \u0648\u062E\u0628\u0631\u0629 \u0633\u0646\u0648\u0627\u062A \u0637\u0648\u064A\u0644\u0629 \u0641\u064A \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627."
  },
  // Saudi DEF (10)
  {
    id: "cancelo",
    nameAr: "\u062C\u0648\u0627\u0648 \u0643\u0627\u0646\u0633\u064A\u0644\u0648",
    nameEn: "Jo\xE3o Cancelo",
    wikiTitle: "Jo\xE3o Cancelo",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646 / \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 86,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 20,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0638\u0647\u064A\u0631 \u0639\u0635\u0631\u064A \u0645\u0647\u0627\u0631\u064A \u0648\u0635\u0627\u0646\u0639 \u0644\u0639\u0628 \u062D\u0642\u064A\u0642\u064A \u0645\u0646 \u0627\u0644\u0623\u0637\u0631\u0627\u0641 \u0645\u0639 \u0627\u0644\u0647\u0644\u0627\u0644."
  },
  {
    id: "koulibaly",
    nameAr: "\u062E\u0627\u0644\u064A\u062F\u0648 \u0643\u0648\u0644\u064A\u0628\u0627\u0644\u064A",
    nameEn: "Kalidou Koulibaly",
    wikiTitle: "Kalidou Koulibaly",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0646\u063A\u0627\u0644",
    nationalityCode: "SN",
    shirtNumber: 3,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0635\u062E\u0631\u0629 \u062F\u0641\u0627\u0639 \u0627\u0644\u0647\u0644\u0627\u0644 \u0648\u0642\u0627\u0626\u062F \u0627\u0644\u0633\u0646\u063A\u0627\u0644 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0643\u0623\u0633 \u0623\u0645\u0645 \u0623\u0641\u0631\u064A\u0642\u064A\u0627."
  },
  {
    id: "laporte",
    nameAr: "\u0625\u064A\u0645\u064A\u0631\u064A\u0643 \u0644\u0627\u0628\u0648\u0631\u062A",
    nameEn: "Aymeric Laporte",
    wikiTitle: "Aymeric Laporte",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 27,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u064A\u0648\u0631\u0648 2024 \u0648\u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0633\u064A\u062A\u064A\u060C \u062A\u0645\u0631\u064A\u0631\u0627\u062A \u064A\u0633\u0627\u0631\u064A\u0629 \u062F\u0642\u064A\u0642\u0629 \u0645\u0646 \u0627\u0644\u062E\u0644\u0641."
  },
  {
    id: "renan-lodi",
    nameAr: "\u0631\u064A\u0646\u0627\u0646 \u0644\u0648\u062F\u064A",
    nameEn: "Renan Lodi",
    wikiTitle: "Renan Lodi",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 81,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u064A\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 6,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0648\u0639\u0631\u0636\u064A\u0627\u062A \u0645\u062A\u0642\u0646\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0628\u0647\u0629 \u0627\u0644\u064A\u0633\u0631\u0649 \u0644\u0644\u0647\u0644\u0627\u0644."
  },
  {
    id: "ibanez",
    nameAr: "\u0631\u0648\u062C\u064A\u0631 \u0625\u064A\u0628\u0627\u0646\u064A\u0632",
    nameEn: "Roger Iba\xF1ez",
    wikiTitle: "Roger Iba\xF1ez",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 81,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0631\u0648\u0645\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 3,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0628\u0631\u0627\u0632\u064A\u0644\u064A \u0633\u0631\u064A\u0639 \u0648\u0645\u0645\u064A\u0632 \u0641\u064A \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0647\u0648\u0627\u0626\u064A\u0629."
  },
  {
    id: "demiral",
    nameAr: "\u0645\u064A\u0631\u064A\u062D \u062F\u064A\u0645\u064A\u0631\u0627\u0644",
    nameEn: "Merih Demiral",
    wikiTitle: "Merih Demiral",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0623\u062A\u0627\u0644\u0627\u0646\u062A\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u062A\u0631\u0643\u064A\u0627",
    nationalityCode: "TR",
    shirtNumber: 28,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0634\u0631\u0627\u0633\u0629 \u062F\u0641\u0627\u0639\u064A\u0629 \u0648\u062A\u0641\u0648\u0642 \u0628\u062F\u0646\u064A \u0645\u0639 \u062E\u0628\u0631\u0629 \u064A\u0648\u0641\u0646\u062A\u0648\u0633 \u0648\u0623\u062A\u0627\u0644\u0627\u0646\u062A\u0627."
  },
  {
    id: "saud-abdulhamid",
    nameAr: "\u0633\u0639\u0648\u062F \u0639\u0628\u062F\u0627\u0644\u062D\u0645\u064A\u062F",
    nameEn: "Saud Abdulhamid",
    wikiTitle: "Saud Abdulhamid",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 81,
    clubAr: "\u0631\u0648\u0645\u0627",
    previousClubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 12,
    kitPrimary: "#8E1F2F",
    kitSecondary: "#E7B422",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0648\u0623\u0648\u0644 \u0644\u0627\u0639\u0628 \u0633\u0639\u0648\u062F\u064A \u064A\u062D\u062A\u0631\u0641 \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A."
  },
  {
    id: "simakan",
    nameAr: "\u0645\u062D\u0645\u062F \u0633\u064A\u0645\u0627\u0643\u0627\u0646",
    nameEn: "Mohamed Simakan",
    wikiTitle: "Mohamed Simakan",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 81,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 3,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0634\u0627\u0628 \u0641\u0631\u0646\u0633\u064A \u0642\u0648\u064A \u0648\u0633\u0631\u064A\u0639 \u0642\u0627\u062F\u0645 \u0645\u0646 \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627 \u0644\u062A\u062F\u0639\u064A\u0645 \u062F\u0641\u0627\u0639 \u0627\u0644\u0646\u0635\u0631."
  },
  {
    id: "al-bulayhi",
    nameAr: "\u0639\u0644\u064A \u0627\u0644\u0628\u0644\u064A\u0647\u064A",
    nameEn: "Ali Al-Bulayhi",
    wikiTitle: "Ali Al-Bulayhi",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0627\u0644\u0641\u062A\u062D",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 5,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0645\u0634\u0627\u0643\u0633 \u0648\u062D\u0627\u0636\u0631 \u0628\u0642\u0648\u0629 \u0641\u064A \u0627\u0644\u0643\u0644\u0627\u0633\u064A\u0643\u0648 \u0648\u0627\u0644\u062F\u064A\u0631\u0628\u064A\u0627\u062A \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629."
  },
  {
    id: "nacho",
    nameAr: "\u0646\u0627\u062A\u0634\u0648 \u0641\u064A\u0631\u0646\u0627\u0646\u062F\u064A\u0632",
    nameEn: "Nacho Fern\xE1ndez",
    wikiTitle: "Nacho (footballer, born 1990)",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0642\u0627\u062F\u0633\u064A\u0629",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 6,
    kitPrimary: "#C81E32",
    kitSecondary: "#E8C52E",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F \u0627\u0644\u0633\u0627\u0628\u0642 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0633\u062A\u0629 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0648\u064A\u0648\u0631\u0648 2024."
  },
  // Saudi MID (12)
  {
    id: "kante",
    nameAr: "\u0646\u063A\u0648\u0644\u0648 \u0643\u0627\u0646\u062A\u064A",
    nameEn: "N'Golo Kant\xE9",
    wikiTitle: "N'Golo Kant\xE9",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 87,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 7,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644\u060C \u0631\u0626\u0629 \u0644\u0627 \u062A\u062A\u0639\u0628 \u0641\u064A \u0627\u0641\u062A\u0643\u0627\u0643 \u0627\u0644\u0643\u0631\u0627\u062A."
  },
  {
    id: "milinkovic-savic",
    nameAr: "\u0633\u064A\u0631\u062C\u064A \u0645\u064A\u0644\u064A\u0646\u0643\u0648\u0641\u064A\u062A\u0634 \u0633\u0627\u0641\u064A\u062A\u0634",
    nameEn: "Sergej Milinkovi\u0107-Savi\u0107",
    wikiTitle: "Sergej Milinkovi\u0107-Savi\u0107",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 86,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0644\u0627\u062A\u0633\u064A\u0648",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0635\u0631\u0628\u064A\u0627",
    nationalityCode: "RS",
    shirtNumber: 22,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0639\u0645\u0644\u0627\u0642 \u0627\u0644\u0648\u0633\u0637 \u0627\u0644\u0635\u0631\u0628\u064A\u060C \u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u062A\u0633\u062C\u064A\u0644 \u0645\u062A\u0643\u0631\u0631 \u0628\u0627\u0644\u0631\u0623\u0633 \u0648\u0627\u0644\u0642\u062F\u0645."
  },
  {
    id: "ruben-neves",
    nameAr: "\u0631\u0648\u0628\u0646 \u0646\u064A\u0641\u064A\u0632",
    nameEn: "R\xFAben Neves",
    wikiTitle: "R\xFAben Neves",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0648\u0648\u0644\u0641\u0631\u0647\u0627\u0645\u0628\u062A\u0648\u0646",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 8,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0627\u064A\u0633\u062A\u0631\u0648 \u0627\u0644\u0647\u0644\u0627\u0644 \u0628\u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u0642\u0637\u0631\u064A\u0629 \u0627\u0644\u0637\u0648\u064A\u0644\u0629 \u0648\u0627\u0644\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0627\u0644\u0635\u0627\u0631\u0648\u062E\u064A\u0629."
  },
  {
    id: "salem-al-dawsari",
    nameAr: "\u0633\u0627\u0644\u0645 \u0627\u0644\u062F\u0648\u0633\u0631\u064A",
    nameEn: "Salem Al-Dawsari",
    wikiTitle: "Salem Al-Dawsari",
    position: "MID",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0641\u064A\u0627\u0631\u064A\u0627\u0644",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 29,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0622\u0633\u064A\u0627 \u0648\u0635\u0627\u062D\u0628 \u0627\u0644\u0647\u062F\u0641 \u0627\u0644\u0623\u0633\u0637\u0648\u0631\u064A \u0636\u062F \u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646 \u0641\u064A \u0627\u0644\u0645\u0648\u0646\u062F\u064A\u0627\u0644."
  },
  {
    id: "brozovic",
    nameAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u0648 \u0628\u0631\u0648\u0632\u0648\u0641\u064A\u062A\u0634",
    nameEn: "Marcelo Brozovi\u0107",
    wikiTitle: "Marcelo Brozovi\u0107",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 83,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0643\u0631\u0648\u0627\u062A\u064A\u0627",
    nationalityCode: "HR",
    shirtNumber: 11,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0636\u0627\u0628\u0637 \u0625\u064A\u0642\u0627\u0639 \u0627\u0644\u0648\u0633\u0637 \u0628\u0644\u064A\u0627\u0642\u0629 \u0642\u064A\u0627\u0633\u064A\u0629 \u0648\u062A\u0645\u0631\u064A\u0631 \u062F\u0642\u064A\u0642 \u062A\u062D\u062A \u0627\u0644\u0636\u063A\u0637."
  },
  {
    id: "fabinho",
    nameAr: "\u0641\u0627\u0628\u064A\u0646\u064A\u0648",
    nameEn: "Fabinho",
    wikiTitle: "Fabinho (footballer, born 1993)",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 83,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F",
    previousClubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 8,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0645\u0639 \u0644\u064A\u0641\u0631\u0628\u0648\u0644 \u0648\u062D\u0635\u0646 \u0627\u0644\u0648\u0633\u0637 \u0627\u0644\u062F\u0641\u0627\u0639\u064A \u0644\u0644\u0627\u062A\u062D\u0627\u062F."
  },
  {
    id: "kessie",
    nameAr: "\u0641\u0631\u0627\u0646\u0643 \u0643\u064A\u0633\u064A",
    nameEn: "Franck Kessi\xE9",
    wikiTitle: "Franck Kessi\xE9",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0633\u0627\u062D\u0644 \u0627\u0644\u0639\u0627\u062C",
    nationalityCode: "CI",
    shirtNumber: 79,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0623\u0645\u0645 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 2024 \u0628\u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u0627\u0646\u0636\u0645\u0627\u0645 \u0645\u0645\u064A\u0632 \u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0646\u062F\u0648\u0642."
  },
  {
    id: "aouar",
    nameAr: "\u062D\u0633\u0627\u0645 \u0639\u0648\u0627\u0631",
    nameEn: "Houssem Aouar",
    wikiTitle: "Houssem Aouar",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F",
    previousClubAr: "\u0631\u0648\u0645\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631",
    nationalityCode: "DZ",
    shirtNumber: 10,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0644\u0627\u0639\u0628 \u062C\u0632\u0627\u0626\u0631\u064A \u0645\u0647\u0627\u0631\u064A \u0628\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0623\u0646\u064A\u0642\u0629 \u0648\u0645\u0633\u0627\u0647\u0645\u0627\u062A \u062A\u0647\u062F\u064A\u0641\u064A\u0629 \u062D\u0627\u0633\u0645\u0629."
  },
  {
    id: "otavio",
    nameAr: "\u0623\u0648\u062A\u0627\u0641\u064A\u0648",
    nameEn: "Ot\xE1vio",
    wikiTitle: "Ot\xE1vio (footballer, born 1995)",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0628\u0648\u0631\u062A\u0648",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 25,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0645\u062C\u0647\u0648\u062F \u0648\u0627\u0641\u0631 \u0648\u0636\u063A\u0637 \u0645\u0633\u062A\u0645\u0631 \u0645\u0639 \u0631\u0628\u0637 \u0630\u0643\u064A \u0628\u064A\u0646 \u0627\u0644\u0648\u0633\u0637 \u0648\u0627\u0644\u0647\u062C\u0648\u0645."
  },
  {
    id: "gabri-veiga",
    nameAr: "\u063A\u0627\u0628\u0631\u064A \u0641\u064A\u063A\u0627",
    nameEn: "Gabri Veiga",
    wikiTitle: "Gabri Veiga",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0633\u064A\u0644\u062A\u0627 \u0641\u064A\u063A\u0648",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 24,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0648\u0647\u0628\u0629 \u0625\u0633\u0628\u0627\u0646\u064A\u0629 \u0634\u0627\u0628\u0629 \u062A\u062A\u0645\u064A\u0632 \u0628\u0627\u0644\u062A\u0642\u062F\u0645 \u0627\u0644\u0633\u0631\u064A\u0639 \u0646\u062D\u0648 \u0627\u0644\u0645\u0631\u0645\u0649."
  },
  {
    id: "kano",
    nameAr: "\u0645\u062D\u0645\u062F \u0643\u0646\u0648",
    nameEn: "Mohamed Kanno",
    wikiTitle: "Mohamed Kanno",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0627\u0644\u0627\u062A\u0641\u0627\u0642",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 28,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0637\u0648\u0644 \u0641\u0627\u0631\u0639 \u0648\u0644\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629\u060C \u0645\u0646 \u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u0648\u0633\u0637 \u0627\u0644\u0633\u0639\u0648\u062F\u064A \u0648\u0627\u0644\u0647\u0644\u0627\u0644\u064A."
  },
  {
    id: "wijnaldum",
    nameAr: "\u062C\u0648\u0631\u062C\u064A\u0646\u064A\u0648 \u0641\u064A\u0646\u0627\u0644\u062F\u0648\u0645",
    nameEn: "Georginio Wijnaldum",
    wikiTitle: "Georginio Wijnaldum",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 81,
    clubAr: "\u0627\u0644\u0627\u062A\u0641\u0627\u0642",
    previousClubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 8,
    kitPrimary: "#0E6B47",
    kitSecondary: "#C81E32",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0645\u0639 \u0644\u064A\u0641\u0631\u0628\u0648\u0644 \u0648\u062E\u0628\u0631\u0629 \u062F\u0648\u0644\u064A\u0629 \u0643\u0628\u064A\u0631\u0629 \u0645\u0639 \u0647\u0648\u0644\u0646\u062F\u0627."
  },
  // Saudi FWD (12)
  {
    id: "ronaldo",
    nameAr: "\u0643\u0631\u064A\u0633\u062A\u064A\u0627\u0646\u0648 \u0631\u0648\u0646\u0627\u0644\u062F\u0648",
    nameEn: "Cristiano Ronaldo",
    wikiTitle: "Cristiano Ronaldo",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 90,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 7,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645\u060C 5 \u0643\u0631\u0627\u062A \u0630\u0647\u0628\u064A\u0629 \u0648\u0647\u062F\u0627\u0641 \u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646."
  },
  {
    id: "benzema",
    nameAr: "\u0643\u0631\u064A\u0645 \u0628\u0646\u0632\u064A\u0645\u0627",
    nameEn: "Karim Benzema",
    wikiTitle: "Karim Benzema",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 88,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 9,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0641\u0627\u0626\u0632 \u0628\u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 2022 \u06485 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0628\u0645\u0647\u0627\u0631\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629."
  },
  {
    id: "mahrez",
    nameAr: "\u0631\u064A\u0627\u0636 \u0645\u062D\u0631\u0632",
    nameEn: "Riyad Mahrez",
    wikiTitle: "Riyad Mahrez",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 86,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631",
    nationalityCode: "DZ",
    shirtNumber: 7,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u062C\u0632\u0627\u0626\u0631\u060C \u0623\u0631\u0648\u0639 \u0643\u0646\u062A\u0631\u0648\u0644 \u0641\u064A \u0627\u0644\u0645\u0644\u0627\u0639\u0628 \u0648\u0628\u0637\u0644 \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0629 \u0648\u0623\u0645\u0645 \u0623\u0641\u0631\u064A\u0642\u064A\u0627."
  },
  {
    id: "mane",
    nameAr: "\u0633\u0627\u062F\u064A\u0648 \u0645\u0627\u0646\u064A",
    nameEn: "Sadio Man\xE9",
    wikiTitle: "Sadio Man\xE9",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0646\u0635\u0631",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0646\u063A\u0627\u0644",
    nationalityCode: "SN",
    shirtNumber: 10,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644\u060C \u0633\u0631\u0639\u0629 \u0648\u0636\u063A\u0637 \u0648\u062D\u0633\u0645 \u0643\u0628\u064A\u0631 \u0645\u0639 \u0627\u0644\u0646\u0635\u0631."
  },
  {
    id: "mitrovic",
    nameAr: "\u0623\u0644\u0643\u0633\u0646\u062F\u0631 \u0645\u064A\u062A\u0631\u0648\u0641\u064A\u062A\u0634",
    nameEn: "Aleksandar Mitrovi\u0107",
    wikiTitle: "Aleksandar Mitrovi\u0107",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0641\u0648\u0644\u0647\u0627\u0645",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0635\u0631\u0628\u064A\u0627",
    nationalityCode: "RS",
    shirtNumber: 9,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0627\u0644\u0647\u0644\u0627\u0644 \u0627\u0644\u062E\u0637\u064A\u0631\u060C \u0645\u0644\u0643 \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0647\u0648\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u062A\u0645\u0631\u0643\u0632 \u0641\u064A \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062C\u0632\u0627\u0621."
  },
  {
    id: "neymar",
    nameAr: "\u0646\u064A\u0645\u0627\u0631 \u062C\u0648\u0646\u064A\u0648\u0631",
    nameEn: "Neymar",
    wikiTitle: "Neymar",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 87,
    clubAr: "\u0633\u0627\u0646\u062A\u0648\u0633",
    previousClubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "solid",
    summaryAr: "\u0623\u062D\u062F \u0623\u0645\u0647\u0631 \u0644\u0627\u0639\u0628\u064A \u0627\u0644\u062C\u064A\u0644\u060C \u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0645\u0639 \u0628\u0631\u0634\u0644\u0648\u0646\u0629 \u0648\u0646\u062C\u0645 \u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644."
  },
  {
    id: "malcom",
    nameAr: "\u0645\u0627\u0644\u0643\u0648\u0645",
    nameEn: "Malcom",
    wikiTitle: "Malcom (footballer)",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 83,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644",
    previousClubAr: "\u0632\u064A\u0646\u064A\u062A \u0633\u0627\u0646 \u0628\u0637\u0631\u0633\u0628\u0631\u063A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 77,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0628\u0631\u0627\u0632\u064A\u0644\u064A \u0633\u0631\u064A\u0639 \u0648\u0645\u062A\u0623\u0644\u0642 \u0628\u0642\u0645\u064A\u0635 \u0627\u0644\u0647\u0644\u0627\u0644 \u062A\u0633\u062C\u064A\u0644\u0627\u064B \u0648\u0635\u0646\u0627\u0639\u0629\u064B."
  },
  {
    id: "firmino",
    nameAr: "\u0631\u0648\u0628\u0631\u062A\u0648 \u0641\u064A\u0631\u0645\u064A\u0646\u0648",
    nameEn: "Roberto Firmino",
    wikiTitle: "Roberto Firmino",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 10,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A \u0648\u0623\u062D\u062F \u0631\u0645\u0648\u0632 \u0645\u062B\u0644\u062B \u0644\u064A\u0641\u0631\u0628\u0648\u0644 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A."
  },
  {
    id: "talisca",
    nameAr: "\u0623\u0646\u062F\u0631\u0633\u0648\u0646 \u062A\u0627\u0644\u064A\u0633\u0643\u0627",
    nameEn: "Talisca",
    wikiTitle: "Talisca",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 82,
    clubAr: "\u0641\u0646\u0631\u0628\u062E\u0634\u0629",
    previousClubAr: "\u0627\u0644\u0646\u0635\u0631",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 94,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0635\u0627\u0631\u0648\u062E\u064A\u0629 \u0648\u0623\u0647\u062F\u0627\u0641 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629 \u0628\u0627\u0644\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062D\u0631\u0629 \u0648\u0627\u0644\u0628\u0639\u064A\u062F\u0629."
  },
  {
    id: "ivan-toney",
    nameAr: "\u0625\u064A\u0641\u0627\u0646 \u062A\u0648\u0646\u064A",
    nameEn: "Ivan Toney",
    wikiTitle: "Ivan Toney",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 82,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0628\u0631\u064A\u0646\u062A\u0641\u0648\u0631\u062F",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 17,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0646 \u0623\u0641\u0636\u0644 \u0645\u0646\u0641\u0630\u064A \u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062C\u0632\u0627\u0621 \u0648\u0642\u0648\u0629 \u0647\u062C\u0648\u0645\u064A\u0629 \u0648\u0627\u0636\u062D\u0629 \u0644\u0644\u0623\u0647\u0644\u064A."
  },
  {
    id: "diaby",
    nameAr: "\u0645\u0648\u0633\u0649 \u062F\u064A\u0627\u0628\u064A",
    nameEn: "Moussa Diaby",
    wikiTitle: "Moussa Diaby",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 83,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F",
    previousClubAr: "\u0623\u0633\u062A\u0648\u0646 \u0641\u064A\u0644\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 19,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0641\u0627\u0626\u0642\u0629 \u0648\u0635\u0646\u0627\u0639\u0629 \u0623\u0647\u062F\u0627\u0641 \u063A\u0632\u064A\u0631\u0629 \u0641\u064A \u0647\u062C\u0648\u0645 \u0627\u0644\u0627\u062A\u062D\u0627\u062F."
  },
  {
    id: "al-buraikan",
    nameAr: "\u0641\u0631\u0627\u0633 \u0627\u0644\u0628\u0631\u064A\u0643\u0627\u0646",
    nameEn: "Firas Al-Buraikan",
    wikiTitle: "Firas Al-Buraikan",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    previousClubAr: "\u0627\u0644\u0641\u062A\u062D",
    leagueAr: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 9,
    kitPrimary: "#0A6847",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0647\u0627\u062C\u0645 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \u0627\u0644\u0623\u0648\u0644 \u0628\u0630\u0643\u0627\u0621 \u0641\u064A \u0627\u0644\u062A\u062D\u0631\u0643 \u0648\u0644\u0645\u0633\u0629 \u064A\u0633\u0627\u0631\u064A\u0629 \u062D\u0627\u0633\u0645\u0629."
  },
  // ================= FAMOUS ARAB LEAGUE ICONS (26) =================
  // GK (4)
  {
    id: "el-shenawy",
    nameAr: "\u0645\u062D\u0645\u062F \u0627\u0644\u0634\u0646\u0627\u0648\u064A",
    nameEn: "Mohamed El Shenawy",
    wikiTitle: "Mohamed El Shenawy",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 83,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0628\u062A\u0631\u0648\u062C\u064A\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 1,
    kitPrimary: "#B81D24",
    kitSecondary: "#F5F5F5",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0627\u0644\u0623\u0647\u0644\u064A \u0648\u0645\u0635\u0631\u060C \u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0648\u062A\u0635\u062F\u064A\u0627\u062A \u0644\u0627 \u062A\u064F\u0646\u0633\u0649."
  },
  {
    id: "awad-mohamed",
    nameAr: "\u0645\u062D\u0645\u062F \u0639\u0648\u0627\u062F",
    nameEn: "Mohamed Awad",
    wikiTitle: "Mohamed Awad (footballer)",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 78,
    clubAr: "\u0627\u0644\u0632\u0645\u0627\u0644\u0643",
    previousClubAr: "\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 1,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#C62828",
    kitPattern: "hoops",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0632\u0645\u0627\u0644\u0643 \u0648\u062A\u0623\u0644\u0642 \u0648\u0627\u0636\u062D \u0641\u064A \u062D\u0633\u0645 \u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062A\u0631\u062C\u064A\u062D \u0627\u0644\u0642\u0627\u0631\u064A\u0629."
  },
  {
    id: "zniti",
    nameAr: "\u0623\u0646\u0633 \u0627\u0644\u0632\u0646\u064A\u062A\u064A",
    nameEn: "Anas Zniti",
    wikiTitle: "Anas Zniti",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u0644\u0631\u064A\u0627\u0636\u064A",
    previousClubAr: "\u0627\u0644\u062C\u064A\u0634 \u0627\u0644\u0645\u0644\u0643\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u063A\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 1,
    kitPrimary: "#0E7A43",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u062D\u0631\u0627\u0633\u0629 \u0627\u0644\u0631\u062C\u0627\u0621 \u0648\u0623\u062D\u062F \u0623\u0628\u0631\u0632 \u0627\u0644\u062D\u0631\u0627\u0633 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0645\u063A\u0631\u0628\u064A\u0629."
  },
  {
    id: "barsham",
    nameAr: "\u0645\u0634\u0639\u0644 \u0628\u0631\u0634\u0645",
    nameEn: "Meshaal Barsham",
    wikiTitle: "Meshaal Barsham",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0633\u062F \u0627\u0644\u0642\u0637\u0631\u064A",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0623\u0633\u0628\u0627\u064A\u0631",
    leagueAr: "\u062F\u0648\u0631\u064A \u0646\u062C\u0648\u0645 \u0642\u0637\u0631",
    leagueGroup: "arab",
    nationalityAr: "\u0642\u0637\u0631",
    nationalityCode: "QA",
    shirtNumber: 22,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0645\u0646\u062A\u062E\u0628 \u0642\u0637\u0631 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0643\u0623\u0633 \u0622\u0633\u064A\u0627 2023 \u0648\u0628\u0637\u0644 \u0627\u0644\u062A\u0635\u062F\u064A \u0644\u0644\u062A\u0631\u062C\u064A\u062D\u064A\u0627\u062A."
  },
  // Arab DEF (6)
  {
    id: "abdelmonem",
    nameAr: "\u0645\u062D\u0645\u062F \u0639\u0628\u062F\u0627\u0644\u0645\u0646\u0639\u0645",
    nameEn: "Mohamed Abdelmonem",
    wikiTitle: "Mohamed Abdelmonem",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 82,
    clubAr: "\u0646\u064A\u0633",
    previousClubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 5,
    kitPrimary: "#B81D24",
    kitSecondary: "#161616",
    kitPattern: "stripes",
    summaryAr: "\u0628\u0637\u0644 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0648\u0635\u0627\u062D\u0628 \u0631\u0623\u0633\u064A\u0629 \u0627\u0644\u0648\u062F\u0627\u062F \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0642\u0628\u0644 \u0627\u0646\u062A\u0642\u0627\u0644\u0647 \u0644\u0646\u064A\u0633."
  },
  {
    id: "maaloul",
    nameAr: "\u0639\u0644\u064A \u0645\u0639\u0644\u0648\u0644",
    nameEn: "Ali Ma\xE2loul",
    wikiTitle: "Ali Ma\xE2loul",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 82,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0627\u0644\u0635\u0641\u0627\u0642\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u062A\u0648\u0646\u0633",
    nationalityCode: "TN",
    shirtNumber: 21,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u062D\u062F \u0623\u0639\u0638\u0645 \u0627\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0628\u0635\u0646\u0627\u0639\u0629 \u0648\u0623\u0647\u062F\u0627\u0641 \u0642\u064A\u0627\u0633\u064A\u0629."
  },
  {
    id: "attiyat-allah",
    nameAr: "\u064A\u062D\u064A\u0649 \u0639\u0637\u064A\u0629 \u0627\u0644\u0644\u0647",
    nameEn: "Yahia Attiyat Allah",
    wikiTitle: "Yahia Attiyat Allah",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0627\u0644\u0648\u062F\u0627\u062F \u0627\u0644\u0631\u064A\u0627\u0636\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 18,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u062D\u0628 \u0639\u0631\u0636\u064A\u0629 \u0647\u062F\u0641 \u0627\u0644\u0646\u0635\u064A\u0631\u064A \u0636\u062F \u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644 \u0641\u064A \u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0642\u0637\u0631."
  },
  {
    id: "meriah",
    nameAr: "\u064A\u0627\u0633\u064A\u0646 \u0645\u0631\u064A\u0627\u062D",
    nameEn: "Yassine Meriah",
    wikiTitle: "Yassine Meriah",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u062A\u0631\u062C\u064A \u0627\u0644\u062A\u0648\u0646\u0633\u064A",
    previousClubAr: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    leagueAr: "\u0627\u0644\u0631\u0627\u0628\u0637\u0629 \u0627\u0644\u062A\u0648\u0646\u0633\u064A\u0629",
    leagueGroup: "arab",
    nationalityAr: "\u062A\u0648\u0646\u0633",
    nationalityCode: "TN",
    shirtNumber: 4,
    kitPrimary: "#E8B71A",
    kitSecondary: "#C62828",
    kitPattern: "stripes",
    summaryAr: "\u0635\u062E\u0631\u0629 \u062F\u0641\u0627\u0639 \u0627\u0644\u062A\u0631\u062C\u064A \u0648\u0645\u0646\u062A\u062E\u0628 \u062A\u0648\u0646\u0633 \u0628\u062E\u0628\u0631\u0629 \u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0648\u062E\u0644\u064A\u062C\u064A\u0629."
  },
  {
    id: "mohamed-hany",
    nameAr: "\u0645\u062D\u0645\u062F \u0647\u0627\u0646\u064A",
    nameEn: "Mohamed Hany",
    wikiTitle: "Mohamed Hany",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0646\u0627\u0634\u0626\u0648 \u0627\u0644\u0623\u0647\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 30,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646 \u062B\u0627\u0628\u062A \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0648\u0645\u062A\u0648\u062C \u0628\u0623\u0631\u0628\u0639\u0629 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0623\u0641\u0631\u064A\u0642\u064A\u0627."
  },
  {
    id: "saiss",
    nameAr: "\u0631\u0648\u0645\u0627\u0646 \u0633\u0627\u064A\u0633",
    nameEn: "Romain Sa\xEFss",
    wikiTitle: "Romain Sa\xEFss",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0633\u062F \u0627\u0644\u0642\u0637\u0631\u064A",
    previousClubAr: "\u0627\u0644\u0634\u0628\u0627\u0628 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0646\u062C\u0648\u0645 \u0642\u0637\u0631",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 29,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0645\u0644\u062D\u0645\u0629 \u0627\u0644\u0645\u063A\u0631\u0628 \u0641\u064A \u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0642\u0637\u0631 \u0648\u0635\u0644\u0627\u0628\u0629 \u062F\u0641\u0627\u0639\u064A\u0629 \u0644\u0627\u0641\u062A\u0629."
  },
  // Arab MID (8)
  {
    id: "emam-ashour",
    nameAr: "\u0625\u0645\u0627\u0645 \u0639\u0627\u0634\u0648\u0631",
    nameEn: "Emam Ashour",
    wikiTitle: "Emam Ashour",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    rating: 82,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0645\u064A\u062A\u0644\u0627\u0646\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 22,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0628\u0631\u0632 \u0644\u0627\u0639\u0628 \u0648\u0633\u0637 \u0641\u064A \u0645\u0635\u0631 \u062D\u0627\u0644\u064A\u0627\u064B \u0628\u0645\u0647\u0627\u0631\u0629 \u0648\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u062D\u0627\u0633\u0645\u0629."
  },
  {
    id: "zizo",
    nameAr: "\u0623\u062D\u0645\u062F \u0633\u064A\u062F \u0632\u064A\u0632\u0648",
    nameEn: "Zizo",
    wikiTitle: "Zizo (footballer)",
    position: "MID",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646 / \u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 83,
    clubAr: "\u0627\u0644\u0632\u0645\u0627\u0644\u0643",
    previousClubAr: "\u0645\u0648\u0631\u064A\u0631\u064A\u0646\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 25,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#C62828",
    kitPattern: "hoops",
    summaryAr: "\u0627\u0644\u0646\u062C\u0645 \u0627\u0644\u0623\u0648\u0644 \u0641\u064A \u0627\u0644\u0632\u0645\u0627\u0644\u0643\u060C \u062F\u0642\u0629 \u0641\u064A \u0627\u0644\u0639\u0631\u0636\u064A\u0627\u062A \u0648\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062C\u0632\u0627\u0621."
  },
  {
    id: "afsha",
    nameAr: "\u0645\u062D\u0645\u062F \u0645\u062C\u062F\u064A \u0623\u0641\u0634\u0629",
    nameEn: "Mohamed Magdy Afsha",
    wikiTitle: "Afsha (footballer)",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0628\u064A\u0631\u0627\u0645\u064A\u062F\u0632",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 19,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: '\u0635\u0627\u062D\u0628 \u0647\u062F\u0641 "\u0627\u0644\u0642\u0627\u0636\u064A\u0629 \u0645\u0645\u0643\u0646" \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0641\u064A \u0646\u0647\u0627\u0626\u064A \u0627\u0644\u0642\u0631\u0646 \u0627\u0644\u0623\u0641\u0631\u064A\u0642\u064A.'
  },
  {
    id: "jabrane",
    nameAr: "\u064A\u062D\u064A\u0649 \u062C\u0628\u0631\u0627\u0646",
    nameEn: "Yahya Jabrane",
    wikiTitle: "Yahya Jabrane",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0643\u0648\u064A\u062A \u0627\u0644\u0643\u0648\u064A\u062A\u064A",
    previousClubAr: "\u0627\u0644\u0648\u062F\u0627\u062F \u0627\u0644\u0631\u064A\u0627\u0636\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u063A\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 5,
    kitPrimary: "#C62828",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0627\u0644\u0648\u062F\u0627\u062F \u0627\u0644\u0633\u0627\u0628\u0642 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 2022."
  },
  {
    id: "marouane-attia",
    nameAr: "\u0645\u0631\u0648\u0627\u0646 \u0639\u0637\u064A\u0629",
    nameEn: "Marwan Attia",
    wikiTitle: "Marwan Attia",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 79,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0627\u0644\u0633\u0643\u0646\u062F\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 13,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062C\u0646\u062F\u064A \u062E\u0637 \u0627\u0644\u0648\u0633\u0637 \u0627\u0644\u0645\u062C\u0647\u0648\u0644 \u0641\u064A \u062A\u062A\u0648\u064A\u062C\u0627\u062A \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0623\u062E\u064A\u0631\u0629."
  },
  {
    id: "shikabala",
    nameAr: "\u0634\u064A\u0643\u0627\u0628\u0627\u0644\u0627",
    nameEn: "Shikabala",
    wikiTitle: "Shikabala",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 81,
    clubAr: "\u0627\u0644\u0632\u0645\u0627\u0644\u0643",
    previousClubAr: "\u0623\u0628\u0648\u0644\u0648\u0646 \u0633\u0645\u064A\u0631\u0646\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#C62828",
    kitPattern: "hoops",
    summaryAr: "\u0627\u0644\u0623\u0628\u0627\u062A\u0634\u064A \u0648\u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0632\u0645\u0627\u0644\u0643 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0633\u0627\u062D\u0631\u0629."
  },
  {
    id: "hassan-al-haydos",
    nameAr: "\u062D\u0633\u0646 \u0627\u0644\u0647\u064A\u062F\u0648\u0633",
    nameEn: "Hassan Al-Haydos",
    wikiTitle: "Hassan Al-Haydos",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 / \u062C\u0646\u0627\u062D",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0633\u062F \u0627\u0644\u0642\u0637\u0631\u064A",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0627\u0644\u0633\u062F",
    leagueAr: "\u062F\u0648\u0631\u064A \u0646\u062C\u0648\u0645 \u0642\u0637\u0631",
    leagueGroup: "arab",
    nationalityAr: "\u0642\u0637\u0631",
    nationalityCode: "QA",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0642\u0637\u0631 \u0641\u064A \u062A\u062A\u0648\u064A\u062C\u064A \u0643\u0623\u0633 \u0622\u0633\u064A\u0627 2019 \u06482023 \u0648\u0631\u0645\u0632 \u0646\u0627\u062F\u064A \u0627\u0644\u0633\u062F."
  },
  {
    id: "sasse",
    nameAr: "\u064A\u0627\u0646 \u0633\u0627\u0633",
    nameEn: "Yan Sasse",
    wikiTitle: "Yan Sasse",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 78,
    clubAr: "\u0627\u0644\u062A\u0631\u062C\u064A \u0627\u0644\u062A\u0648\u0646\u0633\u064A",
    previousClubAr: "\u0648\u064A\u0644\u064A\u0646\u063A\u062A\u0648\u0646 \u0641\u064A\u0646\u064A\u0643\u0633",
    leagueAr: "\u0627\u0644\u0631\u0627\u0628\u0637\u0629 \u0627\u0644\u062A\u0648\u0646\u0633\u064A\u0629",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 10,
    kitPrimary: "#E8B71A",
    kitSecondary: "#C62828",
    kitPattern: "stripes",
    summaryAr: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u062A\u0631\u062C\u064A \u0627\u0644\u0645\u0648\u0647\u0648\u0628 \u0648\u0623\u0628\u0631\u0632 \u0646\u062C\u0648\u0645 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u062A\u0648\u0646\u0633\u064A."
  },
  // Arab FWD (8)
  {
    id: "akram-afif",
    nameAr: "\u0623\u0643\u0631\u0645 \u0639\u0641\u064A\u0641",
    nameEn: "Akram Afif",
    wikiTitle: "Akram Afif",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0645\u0647\u0627\u062C\u0645",
    tier: "star",
    rating: 85,
    clubAr: "\u0627\u0644\u0633\u062F \u0627\u0644\u0642\u0637\u0631\u064A",
    previousClubAr: "\u0641\u064A\u0627\u0631\u064A\u0627\u0644",
    leagueAr: "\u062F\u0648\u0631\u064A \u0646\u062C\u0648\u0645 \u0642\u0637\u0631",
    leagueGroup: "arab",
    nationalityAr: "\u0642\u0637\u0631",
    nationalityCode: "QA",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0622\u0633\u064A\u0627 \u0648\u0647\u062F\u0627\u0641 \u0643\u0623\u0633 \u0622\u0633\u064A\u0627 2023 \u0628\u0645\u0647\u0627\u0631\u0629 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629."
  },
  {
    id: "rahimi",
    nameAr: "\u0633\u0641\u064A\u0627\u0646 \u0631\u062D\u064A\u0645\u064A",
    nameEn: "Soufiane Rahimi",
    wikiTitle: "Soufiane Rahimi",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0645\u0647\u0627\u062C\u0645",
    tier: "star",
    rating: 84,
    clubAr: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    previousClubAr: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u0644\u0631\u064A\u0627\u0636\u064A",
    leagueAr: "\u062F\u0648\u0631\u064A \u0623\u062F\u0646\u0648\u0643 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 21,
    kitPrimary: "#5E2B86",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0622\u0633\u064A\u0627 2024 \u0648\u0623\u0648\u0644\u0645\u0628\u064A\u0627\u062F \u0628\u0627\u0631\u064A\u0633 \u0628\u0644\u0645\u0633\u0629 \u0642\u0627\u062A\u0644\u0629."
  },
  {
    id: "hussein-el-shahat",
    nameAr: "\u062D\u0633\u064A\u0646 \u0627\u0644\u0634\u062D\u0627\u062A",
    nameEn: "Hussein El Shahat",
    wikiTitle: "Hussein El Shahat",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646 / \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 14,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062A\u062E\u0635\u0635 \u0646\u0647\u0627\u0626\u064A\u0627\u062A \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0648\u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0644\u0644\u0623\u0646\u062F\u064A\u0629 \u0628\u0642\u0645\u064A\u0635 \u0627\u0644\u0623\u0647\u0644\u064A."
  },
  {
    id: "almoez-ali",
    nameAr: "\u0627\u0644\u0645\u0639\u0632 \u0639\u0644\u064A",
    nameEn: "Almoez Ali",
    wikiTitle: "Almoez Ali",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 81,
    clubAr: "\u0627\u0644\u062F\u062D\u064A\u0644 \u0627\u0644\u0642\u0637\u0631\u064A",
    previousClubAr: "\u0643\u0648\u0644\u062A\u0648\u0631\u0627\u0644 \u0644\u064A\u0648\u0646\u064A\u0633\u0627",
    leagueAr: "\u062F\u0648\u0631\u064A \u0646\u062C\u0648\u0645 \u0642\u0637\u0631",
    leagueGroup: "arab",
    nationalityAr: "\u0642\u0637\u0631",
    nationalityCode: "QA",
    shirtNumber: 19,
    kitPrimary: "#9B1B30",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0642\u0637\u0631 \u0648\u0635\u0627\u062D\u0628 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u064A\u0627\u0633\u064A \u0641\u064A \u0646\u0633\u062E\u0629 \u0648\u0627\u062D\u062F\u0629 \u0628\u0622\u0633\u064A\u0627."
  },
  {
    id: "kodjo-laba",
    nameAr: "\u0644\u0627\u0628\u0627 \u0643\u0648\u062F\u062C\u0648",
    nameEn: "Kodjo Fo-Doh Laba",
    wikiTitle: "Kodjo Fo-Doh Laba",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 81,
    clubAr: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    previousClubAr: "\u0646\u0647\u0636\u0629 \u0628\u0631\u0643\u0627\u0646",
    leagueAr: "\u062F\u0648\u0631\u064A \u0623\u062F\u0646\u0648\u0643 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u062A\u0648\u063A\u0648",
    nationalityCode: "TG",
    shirtNumber: 9,
    kitPrimary: "#5E2B86",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0622\u0633\u064A\u0627 \u0645\u0639 \u0627\u0644\u0639\u064A\u0646."
  },
  {
    id: "wessam-abou-ali",
    nameAr: "\u0648\u0633\u0627\u0645 \u0623\u0628\u0648 \u0639\u0644\u064A",
    nameEn: "Wessam Abou Ali",
    wikiTitle: "Wessam Abou Ali",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 81,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A",
    previousClubAr: "\u0633\u064A\u0631\u064A\u0648\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
    leagueGroup: "arab",
    nationalityAr: "\u0641\u0644\u0633\u0637\u064A\u0646",
    nationalityCode: "PS",
    shirtNumber: 9,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0635\u0631\u064A \u0648\u0646\u062C\u0645 \u0641\u0644\u0633\u0637\u064A\u0646 \u0628\u0644\u0645\u0633\u0629 \u062D\u0627\u0633\u0645\u0629 \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629."
  },
  {
    id: "ali-mabkhout",
    nameAr: "\u0639\u0644\u064A \u0645\u0628\u062E\u0648\u062A",
    nameEn: "Ali Mabkhout",
    wikiTitle: "Ali Mabkhout",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 80,
    clubAr: "\u0627\u0644\u0646\u0635\u0631 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    previousClubAr: "\u0627\u0644\u062C\u0632\u064A\u0631\u0629",
    leagueAr: "\u062F\u0648\u0631\u064A \u0623\u062F\u0646\u0648\u0643 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",
    nationalityCode: "AE",
    shirtNumber: 7,
    kitPrimary: "#1A479C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A."
  },
  {
    id: "kaabi",
    nameAr: "\u0623\u064A\u0648\u0628 \u0627\u0644\u0643\u0639\u0628\u064A",
    nameEn: "Ayoub El Kaabi",
    wikiTitle: "Ayoub El Kaabi",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 82,
    clubAr: "\u0623\u0648\u0644\u0645\u0628\u064A\u0627\u0643\u0648\u0633",
    previousClubAr: "\u0627\u0644\u0633\u062F \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0645\u063A\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 9,
    kitPrimary: "#C81E32",
    kitSecondary: "#FFFFFF",
    kitPattern: "stripes",
    summaryAr: "\u0646\u062C\u0645 \u0627\u0644\u0648\u062F\u0627\u062F \u0633\u0627\u0628\u0642\u0627\u064B \u0648\u0647\u062F\u0627\u0641 \u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0624\u062A\u0645\u0631 \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A \u0648\u0635\u0627\u062D\u0628 \u0647\u062F\u0641 \u0627\u0644\u0644\u0642\u0628."
  },
  // ================= JORDANIAN LEAGUE & AL-NASHAMA STARS (26) =================
  // GK (4)
  {
    id: "abu-laila",
    nameAr: "\u064A\u0632\u064A\u062F \u0623\u0628\u0648 \u0644\u064A\u0644\u0649",
    nameEn: "Yazeed Abulaila",
    wikiTitle: "Yazeed Abulaila",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 80,
    clubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    previousClubAr: "\u0627\u0644\u062C\u0628\u0644\u064A\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 1,
    kitPrimary: "#E6B81E",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0627\u0644\u0623\u0648\u0644 \u0648\u0628\u0637\u0644 \u0645\u0634\u0648\u0627\u0631 \u0648\u0635\u0627\u0641\u0629 \u0643\u0623\u0633 \u0622\u0633\u064A\u0627 2023 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A."
  },
  {
    id: "al-fakhouri",
    nameAr: "\u0639\u0628\u062F\u0627\u0644\u0644\u0647 \u0627\u0644\u0641\u0627\u062E\u0648\u0631\u064A",
    nameEn: "Abdallah Al-Fakhouri",
    wikiTitle: "Abdallah Al-Fakhouri",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 76,
    clubAr: "\u0627\u0644\u0648\u062D\u062F\u0627\u062A",
    previousClubAr: "\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 1,
    kitPrimary: "#0E7A43",
    kitSecondary: "#C62828",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0634\u0627\u0628 \u0628\u0645\u0631\u0648\u0646\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062D\u0636\u0648\u0631 \u0642\u0648\u064A \u0641\u064A \u0627\u0644\u0642\u0645\u0645 \u0627\u0644\u0623\u0631\u062F\u0646\u064A\u0629."
  },
  {
    id: "amer-shafi",
    nameAr: "\u0639\u0627\u0645\u0631 \u0634\u0641\u064A\u0639",
    nameEn: "Amer Shafi",
    wikiTitle: "Amer Shafi",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 82,
    clubAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u0646\u0634\u0627\u0645\u0649",
    previousClubAr: "\u0627\u0644\u0641\u064A\u062D\u0627\u0621 \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 1,
    kitPrimary: "#C62828",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062D\u0648\u062A \u0622\u0633\u064A\u0627 \u0648\u0623\u0633\u0637\u0648\u0631\u0629 \u062D\u0631\u0627\u0633\u0629 \u0627\u0644\u0623\u0631\u062F\u0646 \u0648\u0627\u0644\u0648\u062D\u062F\u0627\u062A \u0639\u0644\u0649 \u0645\u0631 \u0627\u0644\u062A\u0627\u0631\u064A\u062E."
  },
  {
    id: "noor-bani-atia",
    nameAr: "\u0646\u0648\u0631 \u0628\u0646\u064A \u0639\u0637\u064A\u0629",
    nameEn: "Noor Bani Attiah",
    wikiTitle: "Noor Bani Attiah",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 75,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    previousClubAr: "\u0627\u0644\u0631\u0645\u062B\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 22,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0645\u0645\u064A\u0632 \u0648\u0635\u0627\u062D\u0628 \u0631\u062F\u0629 \u0641\u0639\u0644 \u0633\u0631\u064A\u0639\u0629 \u0641\u064A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0643\u0628\u064A\u0631\u0629."
  },
  // Jordan DEF (6)
  {
    id: "yazan-al-arab",
    nameAr: "\u064A\u0632\u0646 \u0627\u0644\u0639\u0631\u0628",
    nameEn: "Yazan Al-Arab",
    wikiTitle: "Yazan Al-Arab",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 80,
    clubAr: "\u0633\u064A\u0624\u0648\u0644",
    previousClubAr: "\u0645\u0639\u064A\u0630\u0631 \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 5,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0635\u062E\u0631\u0629 \u062F\u0641\u0627\u0639 \u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0648\u0635\u0627\u062D\u0628 \u0627\u0644\u0647\u062F\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0641\u064A \u0645\u0631\u0645\u0649 \u0627\u0644\u0639\u0631\u0627\u0642 \u0628\u0622\u0633\u064A\u0627."
  },
  {
    id: "ehsan-haddad",
    nameAr: "\u0625\u062D\u0633\u0627\u0646 \u062D\u062F\u0627\u062F",
    nameEn: "Ehsan Haddad",
    wikiTitle: "Ehsan Haddad",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 79,
    clubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    previousClubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 23,
    kitPrimary: "#E6B81E",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0627\u0644\u0646\u0634\u0627\u0645\u0649\u060C \u0639\u0631\u0636\u064A\u0627\u062A \u062F\u0642\u064A\u0642\u0629 \u0648\u0627\u0646\u0636\u0628\u0627\u0637 \u0639\u0627\u0644\u064D \u0639\u0644\u0649 \u0627\u0644\u0631\u0648\u0627\u0642 \u0627\u0644\u0623\u064A\u0645\u0646."
  },
  {
    id: "abdallah-nasib",
    nameAr: "\u0639\u0628\u062F\u0627\u0644\u0644\u0647 \u0646\u0635\u064A\u0628 (\u062F\u064A\u0627\u0631\u0627)",
    nameEn: "Abdallah Nasib",
    wikiTitle: "Abdallah Nasib",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 78,
    clubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    previousClubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0627\u0644\u0633\u0643\u0646\u062F\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 3,
    kitPrimary: "#E6B81E",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 \u0642\u0648\u064A \u0641\u064A \u0627\u0644\u0635\u0631\u0627\u0639\u0627\u062A \u0627\u0644\u0647\u0648\u0627\u0626\u064A\u0629 \u0648\u0645\u0646 \u0646\u062C\u0648\u0645 \u0627\u0644\u062D\u0633\u064A\u0646 \u0648\u0627\u0644\u0646\u0634\u0627\u0645\u0649."
  },
  {
    id: "salem-al-ajalin",
    nameAr: "\u0633\u0627\u0644\u0645 \u0627\u0644\u0639\u062C\u0627\u0644\u064A\u0646",
    nameEn: "Salem Al-Ajalin",
    wikiTitle: "Salem Al-Ajalin",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 / \u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 77,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    previousClubAr: "\u0645\u0646\u0634\u064A\u0629 \u0628\u0646\u064A \u062D\u0633\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 17,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0631\u0643\u064A\u0632\u0629 \u062F\u0641\u0627\u0639\u064A\u0629 \u0645\u0647\u0645\u0629 \u0644\u0644\u0641\u064A\u0635\u0644\u064A \u0648\u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0628\u062A\u0639\u062F\u062F \u0645\u0631\u0627\u0643\u0632\u0647 \u0648\u062E\u0628\u0631\u062A\u0647."
  },
  {
    id: "anas-bani-yaseen",
    nameAr: "\u0623\u0646\u0633 \u0628\u0646\u064A \u064A\u0627\u0633\u064A\u0646",
    nameEn: "Anas Bani Yaseen",
    wikiTitle: "Anas Bani Yaseen",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 77,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    previousClubAr: "\u0627\u0644\u0645\u0631\u062E\u064A\u0629 \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 19,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0645\u062E\u0636\u0631\u0645 \u0648\u0623\u062D\u062F \u0623\u0643\u062B\u0631 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u062E\u0648\u0636\u0627\u064B \u0644\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0645\u0639 \u0627\u0644\u0623\u0631\u062F\u0646."
  },
  {
    id: "tareq-khattab",
    nameAr: "\u0637\u0627\u0631\u0642 \u062E\u0637\u0627\u0628",
    nameEn: "Tareq Khattab",
    wikiTitle: "Tareq Khattab",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 76,
    clubAr: "\u0627\u0644\u0648\u062D\u062F\u0627\u062A",
    previousClubAr: "\u0627\u0644\u0633\u0627\u0644\u0645\u064A\u0629 \u0627\u0644\u0643\u0648\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 15,
    kitPrimary: "#0E7A43",
    kitSecondary: "#C62828",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0627\u0644\u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0635\u0644\u0628 \u0648\u0635\u0627\u062D\u0628 \u062E\u0628\u0631\u0629 \u0639\u0631\u0628\u064A\u0629 \u0648\u062E\u0644\u064A\u062C\u064A\u0629 \u0637\u0648\u064A\u0644\u0629."
  },
  // Jordan MID (8)
  {
    id: "noor-al-rawabdeh",
    nameAr: "\u0646\u0648\u0631 \u0627\u0644\u0631\u0648\u0627\u0628\u062F\u0629",
    nameEn: "Noor Al-Rawabdeh",
    wikiTitle: "Noor Al-Rawabdeh",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 79,
    clubAr: "\u0633\u064A\u0644\u0627\u0646\u063A\u0648\u0631",
    previousClubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 8,
    kitPrimary: "#C62828",
    kitSecondary: "#E6B81E",
    kitPattern: "solid",
    summaryAr: "\u0631\u0626\u0629 \u0648\u0633\u0637 \u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0648\u0645\u062C\u0647\u0648\u062F \u0628\u062F\u0646\u064A \u0647\u0627\u0626\u0644 \u0648\u062A\u0646\u0638\u064A\u0645 \u0645\u0645\u062A\u0627\u0632 \u0641\u064A \u0643\u0623\u0633 \u0622\u0633\u064A\u0627."
  },
  {
    id: "nizar-al-rashdan",
    nameAr: "\u0646\u0632\u0627\u0631 \u0627\u0644\u0631\u0634\u062F\u0627\u0646",
    nameEn: "Nizar Al-Rashdan",
    wikiTitle: "Nizar Al-Rashdan",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 79,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    previousClubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 21,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u062D\u0628 \u0647\u062F\u0641 \u0627\u0644\u0641\u0648\u0632 \u0627\u0644\u0623\u0633\u0637\u0648\u0631\u064A \u0641\u064A \u0627\u0644\u062F\u0642\u0627\u0626\u0642 \u0627\u0644\u0623\u062E\u064A\u0631\u0629 \u0636\u062F \u0627\u0644\u0639\u0631\u0627\u0642 \u0628\u0622\u0633\u064A\u0627."
  },
  {
    id: "mahmoud-al-mardi",
    nameAr: "\u0645\u062D\u0645\u0648\u062F \u0627\u0644\u0645\u0631\u0636\u064A",
    nameEn: "Mahmoud Al-Mardi",
    wikiTitle: "Mahmoud Al-Mardi",
    position: "MID",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    rating: 80,
    clubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    previousClubAr: "\u0627\u0644\u0642\u0627\u062F\u0633\u064A\u0629 \u0627\u0644\u0643\u0648\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 13,
    kitPrimary: "#E6B81E",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0627\u0644\u062D\u0633\u064A\u0646 \u0648\u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0628\u0623\u0647\u062F\u0627\u0641 \u0631\u0627\u0626\u0639\u0629 \u0648\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u062D\u0627\u0633\u0645\u0629 \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u0641\u0644 \u0627\u0644\u0643\u0628\u0631\u0649."
  },
  {
    id: "ibrahim-sadeh",
    nameAr: "\u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u0633\u0639\u0627\u062F\u0629",
    nameEn: "Ibrahim Sadeh",
    wikiTitle: "Ibrahim Sadeh",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 77,
    clubAr: "\u0627\u0644\u0645\u062D\u0631\u0642 \u0627\u0644\u0628\u062D\u0631\u064A\u0646\u064A",
    previousClubAr: "\u0627\u0644\u062E\u0648\u0631 \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 16,
    kitPrimary: "#C62828",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0644\u0627\u0639\u0628 \u0648\u0633\u0637 \u0630\u0643\u064A \u0648\u0645\u0645\u064A\u0632 \u0641\u064A \u0646\u0642\u0644 \u0627\u0644\u0643\u0631\u0629 \u0645\u0646 \u0627\u0644\u062F\u0641\u0627\u0639 \u0625\u0644\u0649 \u0627\u0644\u0647\u062C\u0648\u0645."
  },
  {
    id: "rajaei-ayed",
    nameAr: "\u0631\u062C\u0627\u0626\u064A \u0639\u0627\u064A\u062F",
    nameEn: "Rajaei Ayed",
    wikiTitle: "Rajaei Ayed",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 76,
    clubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    previousClubAr: "\u0627\u0644\u0648\u062D\u062F\u0627\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 14,
    kitPrimary: "#E6B81E",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0645\u062D\u0648\u0631 \u0627\u0631\u062A\u0643\u0627\u0632 \u062E\u0628\u064A\u0631 \u0628\u062A\u0645\u0631\u064A\u0631 \u0647\u0627\u062F\u0626 \u0648\u062D\u0636\u0648\u0631 \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0628\u0637\u0648\u0644\u0627\u062A \u0627\u0644\u0645\u062D\u0644\u064A\u0629."
  },
  {
    id: "hassan-abdel-fattah",
    nameAr: "\u062D\u0633\u0646 \u0639\u0628\u062F\u0627\u0644\u0641\u062A\u0627\u062D",
    nameEn: "Hassan Abdel-Fattah",
    wikiTitle: "Hassan Abdel-Fattah",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 80,
    clubAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u0648\u062D\u062F\u0627\u062A",
    previousClubAr: "\u0627\u0644\u062E\u0631\u064A\u0637\u064A\u0627\u062A \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 10,
    kitPrimary: "#0E7A43",
    kitSecondary: "#C62828",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0645\u0627\u064A\u0633\u062A\u0631\u0648 \u0648\u0623\u062D\u062F \u0623\u0639\u0638\u0645 \u0635\u0646\u0627\u0639 \u0627\u0644\u0644\u0639\u0628 \u0648\u0627\u0644\u0647\u062F\u0627\u0641\u064A\u0646 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0623\u0631\u062F\u0646\u064A\u0629."
  },
  {
    id: "saleh-rateb",
    nameAr: "\u0635\u0627\u0644\u062D \u0631\u0627\u062A\u0628",
    nameEn: "Saleh Rateb",
    wikiTitle: "Saleh Rateb",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "alt",
    rating: 76,
    clubAr: "\u0627\u0644\u0648\u062D\u062F\u0627\u062A",
    previousClubAr: "\u0627\u0644\u062E\u0627\u0644\u062F\u064A\u0629 \u0627\u0644\u0628\u062D\u0631\u064A\u0646\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 20,
    kitPrimary: "#0E7A43",
    kitSecondary: "#C62828",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 \u0645\u0647\u0627\u0631\u064A \u0628\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0645\u0645\u064A\u0632\u0629 \u0644\u062E\u0637 \u0627\u0644\u0647\u062C\u0648\u0645."
  },
  {
    id: "baha-abdel-rahman",
    nameAr: "\u0628\u0647\u0627\u0621 \u0639\u0628\u062F\u0627\u0644\u0631\u062D\u0645\u0646",
    nameEn: "Baha' Abdel-Rahman",
    wikiTitle: "Baha' Abdel-Rahman",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 78,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    previousClubAr: "\u0623\u062D\u062F \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 4,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0641\u0639\u062C\u064A \u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0648\u0627\u0644\u0646\u0634\u0627\u0645\u0649\u060C \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0627\u0644\u0628\u0639\u064A\u062F\u0629 \u0648\u0627\u0644\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062D\u0631\u0629."
  },
  // Jordan FWD (8)
  {
    id: "al-taamari",
    nameAr: "\u0645\u0648\u0633\u0649 \u0627\u0644\u062A\u0639\u0645\u0631\u064A",
    nameEn: "Musa Al-Taamari",
    wikiTitle: "Musa Al-Taamari",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 85,
    clubAr: "\u0633\u062A\u0627\u062F \u0631\u064A\u0646",
    previousClubAr: "\u0645\u0648\u0646\u0628\u0644\u064A\u064A\u0647",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A / \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 10,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0645\u064A\u0633\u064A \u0627\u0644\u0623\u0631\u062F\u0646 \u0648\u0646\u062C\u0645 \u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0627\u0644\u0623\u0648\u0644\u060C \u0642\u0627\u062F \u0627\u0644\u0623\u0631\u062F\u0646 \u0644\u0646\u0647\u0627\u0626\u064A \u0622\u0633\u064A\u0627 \u0648\u064A\u0628\u062F\u0639 \u0628\u0641\u0631\u0646\u0633\u0627."
  },
  {
    id: "yazan-al-naimat",
    nameAr: "\u064A\u0632\u0646 \u0627\u0644\u0646\u0639\u064A\u0645\u0627\u062A",
    nameEn: "Yazan Al-Naimat",
    wikiTitle: "Yazan Al-Naimat",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 83,
    clubAr: "\u0627\u0644\u0639\u0631\u0628\u064A \u0627\u0644\u0642\u0637\u0631\u064A",
    previousClubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A / \u062F\u0648\u0631\u064A \u0646\u062C\u0648\u0645 \u0642\u0637\u0631",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 11,
    kitPrimary: "#C62828",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0633\u0641\u0627\u062D \u0627\u0644\u0646\u0634\u0627\u0645\u0649\u060C \u0623\u0628\u062F\u0639 \u0623\u0645\u0627\u0645 \u0643\u0648\u0631\u064A\u0627 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629 \u0648\u0642\u0637\u0631 \u0641\u064A \u0643\u0623\u0633 \u0622\u0633\u064A\u0627 2023."
  },
  {
    id: "ali-olwan",
    nameAr: "\u0639\u0644\u064A \u0639\u0644\u0648\u0627\u0646",
    nameEn: "Ali Olwan",
    wikiTitle: "Ali Olwan",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u062C\u0646\u0627\u062D",
    tier: "star",
    rating: 80,
    clubAr: "\u0633\u064A\u0644\u0627\u0646\u063A\u0648\u0631",
    previousClubAr: "\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 9,
    kitPrimary: "#C62828",
    kitSecondary: "#E6B81E",
    kitPattern: "solid",
    summaryAr: "\u062C\u0646\u0627\u062D \u0648\u0645\u0647\u0627\u062C\u0645 \u0633\u0631\u064A\u0639 \u0648\u0634\u0627\u0628 \u0648\u0623\u062D\u062F \u0623\u0636\u0644\u0627\u0639 \u0645\u062B\u0644\u062B \u0647\u062C\u0648\u0645 \u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0627\u0644\u0630\u0647\u0628\u064A."
  },
  {
    id: "sharara",
    nameAr: "\u0645\u062D\u0645\u062F \u0623\u0628\u0648 \u0632\u0631\u064A\u0642 (\u0634\u0631\u0627\u0631\u0629)",
    nameEn: "Mohammad Abu Zraiq",
    wikiTitle: "Mohammad Abu Zraiq",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 78,
    clubAr: "\u0627\u0644\u0631\u0645\u062B\u0627",
    previousClubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 7,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0627\u0644\u0631\u0645\u062B\u0627 \u0648\u0627\u0644\u062A\u0631\u062C\u064A \u0633\u0627\u0628\u0642\u0627\u064B \u0628\u0645\u0647\u0627\u0631\u0627\u062A \u0648\u0645\u0631\u0627\u0648\u063A\u0627\u062A \u062E\u0637\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A."
  },
  {
    id: "hamza-al-dardour",
    nameAr: "\u062D\u0645\u0632\u0629 \u0627\u0644\u062F\u0631\u062F\u0648\u0631",
    nameEn: "Hamza Al-Dardour",
    wikiTitle: "Hamza Al-Dardour",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 79,
    clubAr: "\u0627\u0644\u0631\u0645\u062B\u0627",
    previousClubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 20,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0623\u0631\u062F\u0646 \u0648\u0635\u0627\u062D\u0628 \u0633\u0648\u0628\u0631 \u0647\u0627\u062A\u0631\u064A\u0643 \u0643\u0623\u0633 \u0622\u0633\u064A\u0627 2015."
  },
  {
    id: "bahaa-faisal",
    nameAr: "\u0628\u0647\u0627\u0621 \u0641\u064A\u0635\u0644",
    nameEn: "Baha'a Faisal",
    wikiTitle: "Baha'a Faisal",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 77,
    clubAr: "\u0627\u0644\u0648\u062D\u062F\u0627\u062A",
    previousClubAr: "\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0642\u0637\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 9,
    kitPrimary: "#0E7A43",
    kitSecondary: "#C62828",
    kitPattern: "solid",
    summaryAr: "\u0645\u0647\u0627\u062C\u0645 \u0627\u0644\u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0642\u0646\u0627\u0635 \u0648\u0647\u062F\u0627\u0641 \u062F\u0648\u0631\u064A \u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0627\u0644\u0642\u0637\u0631\u064A \u0633\u0627\u0628\u0642\u0627\u064B."
  },
  {
    id: "ahmad-ersan",
    nameAr: "\u0623\u062D\u0645\u062F \u0627\u0644\u0639\u0631\u0633\u0627\u0646",
    nameEn: "Ahmad Ersan",
    wikiTitle: "Ahmad Ersan",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646 / \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 77,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A",
    previousClubAr: "\u0643\u0627\u0638\u0645\u0629 \u0627\u0644\u0643\u0648\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 10,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0645\u0648\u0647\u0648\u0628 \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u062F\u0642\u064A\u0642\u0629 \u0648\u0633\u0631\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0637\u0631\u0627\u0641."
  },
  {
    id: "rezq-bani-hani",
    nameAr: "\u0631\u0632\u0642 \u0628\u0646\u064A \u0647\u0627\u0646\u064A",
    nameEn: "Reziq Bani Hani",
    wikiTitle: "Reziq Bani Hani",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 76,
    clubAr: "\u0627\u0644\u062D\u0633\u064A\u0646 \u0625\u0631\u0628\u062F",
    previousClubAr: "\u0633\u064A\u0644\u0627\u0646\u063A\u0648\u0631",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A \u0644\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 19,
    kitPrimary: "#E6B81E",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0645\u0647\u0627\u062C\u0645 \u0623\u0631\u062F\u0646\u064A \u0634\u0627\u0628 \u0648\u0627\u0639\u062F \u0628\u0637\u0627\u0642\u0629 \u0647\u062C\u0648\u0645\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062D\u0636\u0648\u0631 \u062A\u0647\u062F\u064A\u0641\u064A."
  }
];

// src/data/playersEuropeGkDef.ts
var EUROPE_GK_DEF = [
  // ================= GOALKEEPERS (18) =================
  {
    id: "courtois",
    nameAr: "\u062A\u064A\u0628\u0648 \u0643\u0648\u0631\u062A\u0648\u0627",
    nameEn: "Thibaut Courtois",
    wikiTitle: "Thibaut Courtois",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 90,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0644\u062C\u064A\u0643\u0627",
    nationalityCode: "BE",
    shirtNumber: 1,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0639\u0645\u0644\u0627\u0642\u060C \u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0648\u0635\u0627\u062D\u0628 \u062A\u0635\u062F\u064A\u0627\u062A \u062D\u0627\u0633\u0645\u0629 \u0641\u064A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0627\u062A."
  },
  {
    id: "alisson",
    nameAr: "\u0623\u0644\u064A\u0633\u0648\u0646 \u0628\u064A\u0643\u0631",
    nameEn: "Alisson Becker",
    wikiTitle: "Alisson Becker",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 89,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0631\u0648\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 1,
    kitPrimary: "#B81D24",
    kitSecondary: "#E7C86B",
    kitPattern: "solid",
    summaryAr: "\u062A\u0635\u062F\u064A\u0627\u062A \u0645\u0630\u0647\u0644\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u062C\u0647\u0627\u062A \u0627\u0644\u0641\u0631\u062F\u064A\u0629 \u0648\u0628\u0646\u0627\u0621 \u0644\u0639\u0628 \u0647\u0627\u062F\u0626 \u0645\u0646 \u0627\u0644\u062E\u0644\u0641."
  },
  {
    id: "ederson",
    nameAr: "\u0625\u064A\u062F\u0631\u0633\u0648\u0646",
    nameEn: "Ederson",
    wikiTitle: "Ederson (footballer, born 1993)",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 88,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 31,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0628\u064A\u0646 \u0627\u0644\u062D\u0631\u0627\u0633 \u0648\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0637\u0648\u064A\u0644\u0629 \u062F\u0642\u064A\u0642\u0629 \u062A\u0635\u0646\u0639 \u0627\u0644\u0623\u0647\u062F\u0627\u0641."
  },
  {
    id: "donnarumma",
    nameAr: "\u062C\u0627\u0646\u0644\u0648\u064A\u062C\u064A \u062F\u0648\u0646\u0627\u0631\u0648\u0645\u0627",
    nameEn: "Gianluigi Donnarumma",
    wikiTitle: "Gianluigi Donnarumma",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 88,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 1,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0628\u0637\u0644 \u064A\u0648\u0631\u0648 2020 \u0648\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u0628\u0637\u0648\u0644\u0629 \u0628\u0641\u0636\u0644 \u062A\u0623\u0644\u0642\u0647 \u0641\u064A \u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062A\u0631\u062C\u064A\u062D."
  },
  {
    id: "ter-stegen",
    nameAr: "\u0645\u0627\u0631\u0643 \u0623\u0646\u062F\u0631\u064A\u0647 \u062A\u064A\u0631 \u0634\u062A\u064A\u063A\u0646",
    nameEn: "Marc-Andr\xE9 ter Stegen",
    wikiTitle: "Marc-Andr\xE9 ter Stegen",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 88,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u0645\u0648\u0646\u0634\u0646\u063A\u0644\u0627\u062F\u0628\u0627\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 1,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0627\u0626\u062F \u062F\u0641\u0627\u0639 \u0628\u0631\u0634\u0644\u0648\u0646\u0629 \u0628\u0631\u062F\u0648\u062F \u0641\u0639\u0644 \u0633\u0631\u064A\u0639\u0629 \u0648\u062B\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0628\u0627\u0644\u0643\u0631\u0629."
  },
  {
    id: "oblak",
    nameAr: "\u064A\u0627\u0646 \u0623\u0648\u0628\u0644\u0627\u0643",
    nameEn: "Jan Oblak",
    wikiTitle: "Jan Oblak",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 88,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0644\u0648\u0641\u064A\u0646\u064A\u0627",
    nationalityCode: "SI",
    shirtNumber: 13,
    kitPrimary: "#C62828",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0635\u0627\u062D\u0628 \u0631\u0642\u0645 \u0642\u064A\u0627\u0633\u064A \u0641\u064A \u062C\u0648\u0627\u0626\u0632 \u0632\u0627\u0645\u0648\u0631\u0627 \u0648\u0623\u062D\u062F \u0623\u0643\u062B\u0631 \u0627\u0644\u062D\u0631\u0627\u0633 \u062B\u0628\u0627\u062A\u0627\u064B \u0641\u064A \u0623\u0648\u0631\u0648\u0628\u0627."
  },
  {
    id: "neuer",
    nameAr: "\u0645\u0627\u0646\u0648\u064A\u0644 \u0646\u0648\u064A\u0631",
    nameEn: "Manuel Neuer",
    wikiTitle: "Manuel Neuer",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 87,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0634\u0627\u0644\u0643\u0647 04",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 1,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u062D\u0631\u0627\u0633 \u0627\u0644\u0642\u0634\u0627\u0634\u064A\u0646 \u0648\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2014 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0645\u0631\u062A\u064A\u0646."
  },
  {
    id: "emiliano-martinez",
    nameAr: "\u0625\u064A\u0645\u064A\u0644\u064A\u0627\u0646\u0648 \u0645\u0627\u0631\u062A\u064A\u0646\u064A\u0632",
    nameEn: "Emiliano Mart\xEDnez",
    wikiTitle: "Emiliano Mart\xEDnez",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 87,
    clubAr: "\u0623\u0633\u062A\u0648\u0646 \u0641\u064A\u0644\u0627",
    previousClubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 23,
    kitPrimary: "#670E36",
    kitSecondary: "#95BFE5",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0645\u0648\u0646\u062F\u064A\u0627\u0644 2022 \u0648\u0627\u0644\u0641\u0627\u0626\u0632 \u0628\u062C\u0627\u0626\u0632\u0629 \u064A\u0627\u0634\u064A\u0646 \u0644\u0623\u0641\u0636\u0644 \u062D\u0627\u0631\u0633 \u0641\u064A \u0627\u0644\u0639\u0627\u0644\u0645."
  },
  {
    id: "maignan",
    nameAr: "\u0645\u0627\u064A\u0643 \u0645\u064A\u0646\u064A\u0627\u0646",
    nameEn: "Mike Maignan",
    wikiTitle: "Mike Maignan",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    rating: 87,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0644\u064A\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 16,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0641\u0631\u0646\u0633\u0627 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u060C \u0642\u064A\u0627\u062F\u064A \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0648\u0645\u0645\u064A\u0632 \u0641\u064A \u0627\u0644\u062A\u0635\u062F\u064A\u0627\u062A \u0627\u0644\u0642\u0631\u064A\u0628\u0629."
  },
  {
    id: "david-raya",
    nameAr: "\u062F\u064A\u0641\u064A\u062F \u0631\u0627\u064A\u0627",
    nameEn: "David Raya",
    wikiTitle: "David Raya",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 84,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0628\u0631\u064A\u0646\u062A\u0641\u0648\u0631\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 22,
    kitPrimary: "#CE1B28",
    kitSecondary: "#F4F4F4",
    kitPattern: "solid",
    summaryAr: "\u0645\u062A\u0648\u062C \u0628\u0627\u0644\u0642\u0641\u0627\u0632 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0628\u0631\u0627\u0639\u0629 \u0641\u064A \u0627\u0644\u062E\u0631\u0648\u062C \u0644\u0644\u0639\u0631\u0636\u064A\u0627\u062A."
  },
  {
    id: "yann-sommer",
    nameAr: "\u064A\u0627\u0646 \u0633\u0648\u0645\u0631",
    nameEn: "Yann Sommer",
    wikiTitle: "Yann Sommer",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 84,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0648\u064A\u0633\u0631\u0627",
    nationalityCode: "CH",
    shirtNumber: 1,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u062E\u0628\u0631\u0629 \u0643\u0628\u064A\u0631\u0629 \u0648\u0631\u062F\u0629 \u0641\u0639\u0644 \u0633\u0631\u064A\u0639\u0629\u060C \u0642\u0627\u062F \u062F\u0641\u0627\u0639 \u0627\u0644\u0625\u0646\u062A\u0631 \u0644\u0644\u0642\u0628 \u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648."
  },
  {
    id: "unai-simon",
    nameAr: "\u0623\u0648\u0646\u0627\u064A \u0633\u064A\u0645\u0648\u0646",
    nameEn: "Unai Sim\xF3n",
    wikiTitle: "Unai Sim\xF3n",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 83,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643 \u0628\u064A\u0644\u0628\u0627\u0648",
    previousClubAr: "\u0625\u0644\u062A\u0634\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 1,
    kitPrimary: "#D1242B",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0645\u0646\u062A\u062E\u0628 \u0625\u0633\u0628\u0627\u0646\u064A\u0627 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u064A\u0648\u0631\u0648 2024 \u0648\u062B\u0642\u0629 \u0643\u0628\u064A\u0631\u0629 \u062A\u062D\u062A \u0627\u0644\u0636\u063A\u0637."
  },
  {
    id: "mamardashvili",
    nameAr: "\u062C\u064A\u0648\u0631\u062C\u064A \u0645\u0627\u0645\u0627\u0631\u062F\u0627\u0634\u0641\u064A\u0644\u064A",
    nameEn: "Giorgi Mamardashvili",
    wikiTitle: "Giorgi Mamardashvili",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 83,
    clubAr: "\u0641\u0627\u0644\u0646\u0633\u064A\u0627",
    previousClubAr: "\u062F\u064A\u0646\u0627\u0645\u0648 \u062A\u0628\u0644\u064A\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u062C\u0648\u0631\u062C\u064A\u0627",
    nationalityCode: "GE",
    shirtNumber: 25,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#1C1C1C",
    kitPattern: "solid",
    summaryAr: "\u062A\u0623\u0644\u0642 \u0644\u0627\u0641\u062A \u0641\u064A \u0627\u0644\u0644\u064A\u063A\u0627 \u0648\u0627\u0644\u064A\u0648\u0631\u0648 \u0628\u0641\u0636\u0644 \u0637\u0648\u0644\u0647 \u0627\u0644\u0641\u0627\u0631\u0639 \u0648\u0645\u0631\u0648\u0646\u062A\u0647."
  },
  {
    id: "onana",
    nameAr: "\u0623\u0646\u062F\u0631\u064A\u0647 \u0623\u0648\u0646\u0627\u0646\u0627",
    nameEn: "Andr\xE9 Onana",
    wikiTitle: "Andr\xE9 Onana",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 82,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0648\u0646",
    nationalityCode: "CM",
    shirtNumber: 24,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u064A\u062C\u064A\u062F \u0627\u0644\u0644\u0639\u0628 \u0628\u0627\u0644\u0642\u062F\u0645\u064A\u0646 \u0648\u0643\u0633\u0631 \u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u0623\u0648\u0644\u064A \u0641\u064A \u0628\u0646\u0627\u0621 \u0627\u0644\u0647\u062C\u0645\u0629."
  },
  {
    id: "kobel",
    nameAr: "\u063A\u0631\u064A\u063A\u0648\u0631 \u0643\u0648\u0628\u064A\u0644",
    nameEn: "Gregor Kobel",
    wikiTitle: "Gregor Kobel",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    previousClubAr: "\u0634\u062A\u0648\u062A\u063A\u0627\u0631\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0648\u064A\u0633\u0631\u0627",
    nationalityCode: "CH",
    shirtNumber: 1,
    kitPrimary: "#E8C52E",
    kitSecondary: "#181818",
    kitPattern: "solid",
    summaryAr: "\u0635\u0645\u0627\u0645 \u0623\u0645\u0627\u0646 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F \u0648\u0623\u062D\u062F \u0623\u0628\u0631\u0632 \u062D\u0631\u0627\u0633 \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627 \u0641\u064A \u0627\u0644\u062A\u0635\u062F\u064A\u0627\u062A \u0627\u0644\u0635\u0639\u0628\u0629."
  },
  {
    id: "lunin",
    nameAr: "\u0623\u0646\u062F\u0631\u064A \u0644\u0648\u0646\u064A\u0646",
    nameEn: "Andriy Lunin",
    wikiTitle: "Andriy Lunin",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 82,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0623\u0648\u0641\u064A\u064A\u062F\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0648\u0643\u0631\u0627\u0646\u064A\u0627",
    nationalityCode: "UA",
    shirtNumber: 13,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062A\u0631\u062C\u064A\u062D \u0623\u0645\u0627\u0645 \u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A \u0641\u064A \u0637\u0631\u064A\u0642 \u0644\u0642\u0628 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "pickford",
    nameAr: "\u062C\u0648\u0631\u062F\u0627\u0646 \u0628\u064A\u0643\u0641\u0648\u0631\u062F",
    nameEn: "Jordan Pickford",
    wikiTitle: "Jordan Pickford",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 82,
    clubAr: "\u0625\u064A\u0641\u0631\u062A\u0648\u0646",
    previousClubAr: "\u0633\u0646\u062F\u0631\u0644\u0627\u0646\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 1,
    kitPrimary: "#1A479C",
    kitSecondary: "#F5F5F5",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0625\u0646\u062C\u0644\u062A\u0631\u0627 \u0627\u0644\u0623\u0648\u0644 \u0628\u0631\u0648\u062D \u0639\u0627\u0644\u064A\u0629 \u0648\u062A\u0635\u062F\u064A\u0627\u062A \u0645\u062A\u0643\u0631\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649."
  },
  {
    id: "chevalier",
    nameAr: "\u0644\u0648\u0643\u0627\u0633 \u0634\u0648\u0641\u0627\u0644\u064A\u064A\u0647",
    nameEn: "Lucas Chevalier",
    wikiTitle: "Lucas Chevalier",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    rating: 81,
    clubAr: "\u0644\u064A\u0644",
    previousClubAr: "\u0641\u0627\u0644\u0646\u0633\u064A\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 30,
    kitPrimary: "#C81D25",
    kitSecondary: "#1B2D52",
    kitPattern: "solid",
    summaryAr: "\u0645\u0648\u0647\u0628\u0629 \u0641\u0631\u0646\u0633\u064A\u0629 \u0635\u0627\u0639\u062F\u0629 \u0641\u064A \u0627\u0644\u062D\u0631\u0627\u0633\u0629 \u0628\u0623\u062F\u0627\u0621 \u0631\u0634\u064A\u0642 \u0648\u062B\u0628\u0627\u062A \u0641\u064A \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0647\u0648\u0627\u0626\u064A\u0629."
  },
  // ================= DEFENDERS (42) =================
  {
    id: "van-dijk",
    nameAr: "\u0641\u064A\u0631\u062C\u064A\u0644 \u0641\u0627\u0646 \u062F\u0627\u064A\u0643",
    nameEn: "Virgil van Dijk",
    wikiTitle: "Virgil van Dijk",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 90,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0633\u0627\u0648\u062B\u0647\u0627\u0645\u0628\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 4,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u062F\u0641\u0627\u0639 \u0644\u064A\u0641\u0631\u0628\u0648\u0644\u060C \u062A\u0641\u0648\u0642 \u0647\u0648\u0627\u0626\u064A \u0648\u062A\u0645\u0631\u0643\u0632 \u0645\u062B\u0627\u0644\u064A \u0648\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0642\u0637\u0631\u064A\u0629 \u0645\u062A\u0642\u0646\u0629."
  },
  {
    id: "ruben-dias",
    nameAr: "\u0631\u0648\u0628\u0646 \u062F\u064A\u0627\u0632",
    nameEn: "R\xFAben Dias",
    wikiTitle: "R\xFAben Dias",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 88,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 3,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0635\u062E\u0631\u0629 \u062F\u0641\u0627\u0639 \u0627\u0644\u0633\u064A\u062A\u064A \u0648\u0635\u0627\u062D\u0628 \u0634\u062E\u0635\u064A\u0629 \u0642\u064A\u0627\u062F\u064A\u0629 \u062D\u0627\u0633\u0645\u0629 \u0641\u064A \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0629."
  },
  {
    id: "saliba",
    nameAr: "\u0648\u064A\u0644\u064A\u0627\u0645 \u0633\u0627\u0644\u064A\u0628\u0627",
    nameEn: "William Saliba",
    wikiTitle: "William Saliba",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 88,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 2,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0648\u0621 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A \u0648\u0633\u0631\u0639\u0629 \u0641\u064A \u0627\u0644\u062A\u063A\u0637\u064A\u0629\u060C \u0623\u062D\u062F \u0623\u0641\u0636\u0644 \u0642\u0644\u0648\u0628 \u0627\u0644\u062F\u0641\u0627\u0639 \u062D\u0627\u0644\u064A\u0627\u064B."
  },
  {
    id: "rudiger",
    nameAr: "\u0623\u0646\u0637\u0648\u0646\u064A\u0648 \u0631\u0648\u062F\u064A\u063A\u0631",
    nameEn: "Antonio R\xFCdiger",
    wikiTitle: "Antonio R\xFCdiger",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 88,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 22,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0634\u0631\u0627\u0633\u0629 \u062F\u0641\u0627\u0639\u064A\u0629 \u0648\u0633\u0631\u0639\u0629 \u0639\u0627\u0644\u064A\u0629\u060C \u0627\u062E\u062A\u0635\u0627\u0635\u064A \u0625\u064A\u0642\u0627\u0641 \u0623\u062E\u0637\u0631 \u0627\u0644\u0645\u0647\u0627\u062C\u0645\u064A\u0646."
  },
  {
    id: "hakimi",
    nameAr: "\u0623\u0634\u0631\u0641 \u062D\u0643\u064A\u0645\u064A",
    nameEn: "Achraf Hakimi",
    wikiTitle: "Achraf Hakimi",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 87,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 2,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0623\u0633\u0631\u0639 \u0638\u0647\u064A\u0631 \u0639\u0631\u0628\u064A \u0648\u0639\u0627\u0644\u0645\u064A\u060C \u0646\u062C\u0645 \u0646\u0635\u0641 \u0646\u0647\u0627\u0626\u064A \u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0642\u0637\u0631 \u0645\u0639 \u0627\u0644\u0645\u063A\u0631\u0628."
  },
  {
    id: "alexander-arnold",
    nameAr: "\u062A\u0631\u064A\u0646\u062A \u0623\u0644\u0643\u0633\u0646\u062F\u0631 \u0623\u0631\u0646\u0648\u0644\u062F",
    nameEn: "Trent Alexander-Arnold",
    wikiTitle: "Trent Alexander-Arnold",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 87,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 66,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 \u0645\u0646 \u0645\u0631\u0643\u0632 \u0627\u0644\u0638\u0647\u064A\u0631 \u0628\u0639\u0631\u0636\u064A\u0627\u062A \u0648\u0643\u0631\u0627\u062A \u062B\u0627\u0628\u062A\u0629 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629."
  },
  {
    id: "carvajal",
    nameAr: "\u062F\u0627\u0646\u064A \u0643\u0627\u0631\u0641\u0627\u062E\u0627\u0644",
    nameEn: "Dani Carvajal",
    wikiTitle: "Dani Carvajal",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 87,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 2,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 6 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0648\u064A\u0648\u0631\u0648 2024\u060C \u0631\u0648\u062D \u0642\u062A\u0627\u0644\u064A\u0629 \u0644\u0627 \u062A\u0646\u062A\u0647\u064A."
  },
  {
    id: "theo-hernandez",
    nameAr: "\u062B\u064A\u0648 \u0647\u064A\u0631\u0646\u0627\u0646\u062F\u064A\u0632",
    nameEn: "Th\xE9o Hernandez",
    wikiTitle: "Th\xE9o Hernandez",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 87,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 19,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0646\u0637\u0644\u0627\u0642\u0627\u062A \u0647\u062C\u0648\u0645\u064A\u0629 \u0643\u0627\u0633\u062D\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u064A\u0633\u0631\u0649 \u0648\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0642\u0648\u064A\u0629."
  },
  {
    id: "bastoni",
    nameAr: "\u0623\u0644\u064A\u0633\u0627\u0646\u062F\u0631\u0648 \u0628\u0627\u0633\u062A\u0648\u0646\u064A",
    nameEn: "Alessandro Bastoni",
    wikiTitle: "Alessandro Bastoni",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 87,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0628\u0627\u0631\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 95,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0645\u062F\u0627\u0641\u0639 \u0623\u064A\u0633\u0631 \u0627\u0644\u0642\u062F\u0645 \u0641\u064A \u0628\u0646\u0627\u0621 \u0627\u0644\u0647\u062C\u0645\u0627\u062A \u0648\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0637\u0648\u0644\u064A\u0629."
  },
  {
    id: "gabriel",
    nameAr: "\u063A\u0627\u0628\u0631\u064A\u064A\u0644 \u0645\u0627\u063A\u0627\u0644\u0647\u0627\u064A\u0633",
    nameEn: "Gabriel Magalh\xE3es",
    wikiTitle: "Gabriel Magalh\xE3es",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 86,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0644\u064A\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 6,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062B\u0646\u0627\u0626\u064A \u0635\u0644\u0628 \u0645\u0639 \u0633\u0627\u0644\u064A\u0628\u0627 \u0648\u062E\u0637\u0648\u0631\u0629 \u062F\u0627\u0626\u0645\u0629 \u0641\u064A \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0631\u0643\u0646\u064A\u0629."
  },
  {
    id: "marquinhos",
    nameAr: "\u0645\u0627\u0631\u0643\u064A\u0646\u064A\u0648\u0633",
    nameEn: "Marquinhos",
    wikiTitle: "Marquinhos",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0631\u0648\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 5,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0642\u0627\u0626\u062F \u0628\u0627\u0631\u064A\u0633 \u0627\u0644\u0645\u062E\u0636\u0631\u0645\u060C \u0630\u0643\u0627\u0621 \u062A\u0643\u062A\u064A\u0643\u064A \u0648\u0645\u0631\u0648\u0646\u0629 \u0641\u064A \u0627\u0644\u062E\u0637 \u0627\u0644\u062E\u0644\u0641\u064A."
  },
  {
    id: "alaba",
    nameAr: "\u062F\u0627\u0641\u064A\u062F \u0623\u0644\u0627\u0628\u0627",
    nameEn: "David Alaba",
    wikiTitle: "David Alaba",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 85,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0646\u0645\u0633\u0627",
    nationalityCode: "AT",
    shirtNumber: 4,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0645\u062A\u0648\u062C \u0628\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 4 \u0645\u0631\u0627\u062A \u0648\u064A\u062C\u064A\u062F \u0627\u0644\u0644\u0639\u0628 \u0641\u064A \u0627\u0644\u062F\u0641\u0627\u0639 \u0648\u0627\u0644\u0638\u0647\u064A\u0631 \u0648\u0627\u0644\u0648\u0633\u0637."
  },
  {
    id: "alphonso-davies",
    nameAr: "\u0623\u0644\u0641\u0648\u0646\u0633\u0648 \u062F\u064A\u0641\u064A\u0632",
    nameEn: "Alphonso Davies",
    wikiTitle: "Alphonso Davies",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 85,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0641\u0627\u0646\u0643\u0648\u0641\u0631 \u0648\u0627\u064A\u062A\u0643\u0627\u0628\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0646\u062F\u0627",
    nationalityCode: "CA",
    shirtNumber: 19,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0633\u0631\u0639\u0629 \u062E\u0627\u0631\u0642\u0629 \u062A\u063A\u0637\u064A \u0627\u0644\u0645\u0644\u0639\u0628 \u0637\u0648\u0644\u0627\u064B \u0648\u0639\u0631\u0636\u0627\u064B \u0645\u0639 \u0645\u0633\u0627\u0647\u0645\u0627\u062A \u0647\u062C\u0648\u0645\u064A\u0629 \u0641\u0639\u0627\u0644\u0629."
  },
  {
    id: "gvardiol",
    nameAr: "\u064A\u0648\u0634\u0643\u0648 \u063A\u0641\u0627\u0631\u062F\u064A\u0648\u0644",
    nameEn: "Jo\u0161ko Gvardiol",
    wikiTitle: "Jo\u0161ko Gvardiol",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 / \u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 86,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0631\u0648\u0627\u062A\u064A\u0627",
    nationalityCode: "HR",
    shirtNumber: 24,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0639\u0635\u0631\u064A \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0623\u062F\u0648\u0627\u0631\u060C \u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u0644\u0645\u0633\u0629 \u0647\u062C\u0648\u0645\u064A\u0629 \u0645\u0645\u064A\u0632\u0629."
  },
  {
    id: "kounde",
    nameAr: "\u062C\u0648\u0644 \u0643\u0648\u0646\u062F\u064A",
    nameEn: "Jules Kound\xE9",
    wikiTitle: "Jules Kound\xE9",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646 / \u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0625\u0634\u0628\u064A\u0644\u064A\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 23,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u062A\u0632\u0627\u0645 \u062F\u0641\u0627\u0639\u064A \u0639\u0627\u0644\u064D \u0648\u0644\u064A\u0627\u0642\u0629 \u0628\u062F\u0646\u064A\u0629 \u0645\u0630\u0647\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0631\u0648\u0627\u0642 \u0627\u0644\u0623\u064A\u0645\u0646."
  },
  {
    id: "araujo",
    nameAr: "\u0631\u0648\u0646\u0627\u0644\u062F \u0623\u0631\u0627\u0648\u062E\u0648",
    nameEn: "Ronald Ara\xFAjo",
    wikiTitle: "Ronald Ara\xFAjo",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 85,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0628\u0648\u0633\u0637\u0646 \u0631\u064A\u0641\u0631",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0648\u0631\u0648\u063A\u0648\u0627\u064A",
    nationalityCode: "UY",
    shirtNumber: 4,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u062A\u0641\u0648\u0642 \u0643\u0628\u064A\u0631 \u0641\u064A \u0627\u0644\u0635\u0631\u0627\u0639\u0627\u062A \u0627\u0644\u062B\u0646\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0647\u0648\u0627\u0626\u064A\u0629."
  },
  {
    id: "militao",
    nameAr: "\u0625\u064A\u062F\u064A\u0631 \u0645\u064A\u0644\u064A\u062A\u0627\u0648",
    nameEn: "\xC9der Milit\xE3o",
    wikiTitle: "\xC9der Milit\xE3o",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    rating: 85,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0648\u0631\u062A\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 3,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0633\u0631\u064A\u0639 \u0648\u0642\u0648\u064A \u0641\u064A \u0627\u0644\u0627\u0631\u062A\u0642\u0627\u0621\u0627\u062A\u060C \u0631\u0643\u064A\u0632\u0629 \u0645\u0647\u0645\u0629 \u0641\u064A \u062A\u062A\u0648\u064A\u062C\u0627\u062A \u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F."
  },
  {
    id: "dimarco",
    nameAr: "\u0641\u064A\u062F\u064A\u0631\u064A\u0643\u0648 \u062F\u064A\u0645\u0627\u0631\u0643\u0648",
    nameEn: "Federico Dimarco",
    wikiTitle: "Federico Dimarco",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 85,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0647\u064A\u0644\u0627\u0633 \u0641\u064A\u0631\u0648\u0646\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 32,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u064A\u0633\u0631\u0649 \u0633\u0627\u062D\u0631\u0629 \u0641\u064A \u0627\u0644\u0639\u0631\u0636\u064A\u0627\u062A \u0648\u0627\u0644\u062A\u0633\u062F\u064A\u062F\u0627\u062A\u060C \u0645\u062D\u0631\u0643 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u064A\u0633\u0631\u0649 \u0644\u0644\u0625\u0646\u062A\u0631."
  },
  {
    id: "grimaldo",
    nameAr: "\u0623\u0644\u064A\u0643\u0633 \u063A\u0631\u064A\u0645\u0627\u0644\u062F\u0648",
    nameEn: "\xC1lex Grimaldo",
    wikiTitle: "\xC1lex Grimaldo",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 20,
    kitPrimary: "#C61F25",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0633\u0627\u0647\u0645 \u0628\u063A\u0632\u0627\u0631\u0629 \u0641\u064A \u062A\u062A\u0648\u064A\u062C \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0628\u0641\u0636\u0644 \u0631\u0643\u0644\u0627\u062A\u0647 \u0627\u0644\u062D\u0631\u0629 \u0648\u0635\u0646\u0627\u0639\u062A\u0647."
  },
  {
    id: "frimpong",
    nameAr: "\u062C\u064A\u0631\u064A\u0645\u064A \u0641\u0631\u064A\u0645\u0628\u0648\u0646\u063A",
    nameEn: "Jeremie Frimpong",
    wikiTitle: "Jeremie Frimpong",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 85,
    clubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    previousClubAr: "\u0633\u0644\u062A\u064A\u0643",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 30,
    kitPrimary: "#C61F25",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0627\u0646\u0641\u062C\u0627\u0631\u064A\u0629 \u0648\u0641\u0627\u0639\u0644\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u0641 \u0627\u0644\u0623\u064A\u0645\u0646."
  },
  {
    id: "kyle-walker",
    nameAr: "\u0643\u0627\u064A\u0644 \u0648\u0648\u0643\u0631",
    nameEn: "Kyle Walker",
    wikiTitle: "Kyle Walker",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 85,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 2,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0642\u064A\u0627\u0633\u064A\u0629 \u0648\u062E\u0628\u0631\u0629 \u0647\u0627\u0626\u0644\u0629 \u0641\u064A \u0625\u064A\u0642\u0627\u0641 \u0623\u0628\u0631\u0632 \u0627\u0644\u0623\u062C\u0646\u062D\u0629 \u0641\u064A \u0627\u0644\u0639\u0627\u0644\u0645."
  },
  {
    id: "stones",
    nameAr: "\u062C\u0648\u0646 \u0633\u062A\u0648\u0646\u0632",
    nameEn: "John Stones",
    wikiTitle: "John Stones",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 84,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0625\u064A\u0641\u0631\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 5,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0631\u0648\u0646\u0629 \u062A\u0643\u062A\u064A\u0643\u064A\u0629 \u062A\u0633\u0645\u062D \u0644\u0647 \u0628\u0627\u0644\u062A\u0642\u062F\u0645 \u0625\u0644\u0649 \u062E\u0637 \u0627\u0644\u0648\u0633\u0637 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u062D\u0648\u0627\u0630."
  },
  {
    id: "konate",
    nameAr: "\u0625\u0628\u0631\u0627\u0647\u064A\u0645\u0627 \u0643\u0648\u0646\u0627\u062A\u064A",
    nameEn: "Ibrahima Konat\xE9",
    wikiTitle: "Ibrahima Konat\xE9",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 84,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 5,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u062A\u063A\u0637\u064A\u0629 \u0633\u0631\u064A\u0639\u0629 \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0644\u0641 \u0627\u0644\u0638\u0647\u064A\u0631 \u0627\u0644\u0623\u064A\u0645\u0646."
  },
  {
    id: "robertson",
    nameAr: "\u0623\u0646\u062F\u0631\u0648 \u0631\u0648\u0628\u0631\u062A\u0633\u0648\u0646",
    nameEn: "Andrew Robertson",
    wikiTitle: "Andrew Robertson",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 84,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0647\u0627\u0644 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0633\u0643\u062A\u0644\u0646\u062F\u0627",
    nationalityCode: "GB",
    shirtNumber: 26,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u062D\u062F \u0623\u0643\u062B\u0631 \u0627\u0644\u0645\u062F\u0627\u0641\u0639\u064A\u0646 \u0635\u0646\u0627\u0639\u0629\u064B \u0644\u0644\u0623\u0647\u062F\u0627\u0641 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A."
  },
  {
    id: "upamecano",
    nameAr: "\u062F\u0627\u064A\u0648\u062A \u0623\u0648\u0628\u0627\u0645\u064A\u0643\u0627\u0646\u0648",
    nameEn: "Dayot Upamecano",
    wikiTitle: "Dayot Upamecano",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 83,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 2,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0646\u064A\u0629 \u0642\u0648\u064A\u0629 \u0648\u0633\u0631\u0639\u0629 \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u0643\u0631\u0629 \u0648\u0627\u0644\u0627\u0646\u0637\u0644\u0627\u0642 \u0628\u0647\u0627 \u0645\u0646 \u0627\u0644\u062E\u0644\u0641."
  },
  {
    id: "kim-min-jae",
    nameAr: "\u0643\u064A\u0645 \u0645\u064A\u0646 \u062C\u0627\u064A",
    nameEn: "Kim Min-jae",
    wikiTitle: "Kim Min-jae",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 83,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0646\u0627\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0648\u0631\u064A\u0627 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629",
    nationalityCode: "KR",
    shirtNumber: 3,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0645\u062F\u0627\u0641\u0639 \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A \u0633\u0627\u0628\u0642\u0627\u064B \u0648\u0628\u0637\u0644 \u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648 \u0645\u0639 \u0646\u0627\u0628\u0648\u0644\u064A."
  },
  {
    id: "bremer",
    nameAr: "\u063A\u0644\u064A\u0633\u0648\u0646 \u0628\u0631\u064A\u0645\u0631",
    nameEn: "Gleison Bremer",
    wikiTitle: "Bremer (footballer)",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 84,
    clubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633",
    previousClubAr: "\u062A\u0648\u0631\u064A\u0646\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 3,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0627\u0626\u062F \u062F\u0641\u0627\u0639 \u064A\u0648\u0641\u0646\u062A\u0648\u0633 \u0648\u0635\u0644\u0627\u0628\u0629 \u0643\u0628\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0631\u0642\u0627\u0628\u0629 \u0627\u0644\u0644\u0635\u064A\u0642\u0629."
  },
  {
    id: "lisandro-martinez",
    nameAr: "\u0644\u064A\u0633\u0627\u0646\u062F\u0631\u0648 \u0645\u0627\u0631\u062A\u064A\u0646\u064A\u0632",
    nameEn: "Lisandro Mart\xEDnez",
    wikiTitle: "Lisandro Mart\xEDnez",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 83,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0623\u064A\u0627\u0643\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 6,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0628\u0631\u0648\u062D \u0642\u062A\u0627\u0644\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u062D\u0627\u062F\u0629 \u0628\u064A\u0646 \u0627\u0644\u062E\u0637\u0648\u0637."
  },
  {
    id: "ben-white",
    nameAr: "\u0628\u0646 \u0648\u0627\u064A\u062A",
    nameEn: "Ben White",
    wikiTitle: "Ben White",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 83,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0628\u0631\u0627\u064A\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 4,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0646\u0636\u0628\u0627\u0637 \u062A\u0643\u062A\u064A\u0643\u064A \u0648\u062A\u0643\u0627\u0645\u0644 \u0631\u0627\u0626\u0639 \u0645\u0639 \u0633\u0627\u0643\u0627 \u0639\u0644\u0649 \u0627\u0644\u062C\u0628\u0647\u0629 \u0627\u0644\u064A\u0645\u0646\u0649."
  },
  {
    id: "cubarsi",
    nameAr: "\u0628\u0627\u0648 \u0643\u0648\u0628\u0627\u0631\u0633\u064A",
    nameEn: "Pau Cubars\xED",
    wikiTitle: "Pau Cubars\xED",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 82,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0644\u0627\u0645\u0627\u0633\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 2,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0648\u0647\u0628\u0629 \u0634\u0627\u0628\u0629 \u0646\u0627\u0636\u062C\u0629 \u062C\u062F\u0627\u064B \u0641\u064A \u0625\u062E\u0631\u0627\u062C \u0627\u0644\u0643\u0631\u0629 \u0648\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A."
  },
  {
    id: "nuno-mendes",
    nameAr: "\u0646\u0648\u0646\u0648 \u0645\u064A\u0646\u062F\u064A\u0632",
    nameEn: "Nuno Mendes",
    wikiTitle: "Nuno Mendes",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0633\u0628\u0648\u0631\u062A\u064A\u0646\u063A \u0644\u0634\u0628\u0648\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 25,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062A\u063A\u0637\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629 \u0648\u062F\u0641\u0627\u0639\u064A\u0629 \u0645\u062A\u0648\u0627\u0632\u0646\u0629 \u0641\u064A \u0627\u0644\u0631\u0648\u0627\u0642 \u0627\u0644\u0623\u064A\u0633\u0631."
  },
  {
    id: "mendes-tah",
    nameAr: "\u062C\u0648\u0646\u0627\u062B\u0627\u0646 \u062A\u0627\u0647",
    nameEn: "Jonathan Tah",
    wikiTitle: "Jonathan Tah",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    previousClubAr: "\u0647\u0627\u0645\u0628\u0648\u0631\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 4,
    kitPrimary: "#C61F25",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0639\u0645\u0648\u062F \u0627\u0644\u062F\u0641\u0627\u0639 \u0641\u064A \u0645\u0648\u0633\u0645 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646 \u0627\u0644\u0630\u0647\u0628\u064A \u0628\u0644\u0627 \u0647\u0632\u064A\u0645\u0629."
  },
  {
    id: "ferland-mendy",
    nameAr: "\u0641\u064A\u0631\u0644\u0627\u0646\u062F \u0645\u064A\u0646\u062F\u064A",
    nameEn: "Ferland Mendy",
    wikiTitle: "Ferland Mendy",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 83,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0644\u064A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 23,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u062C\u062F\u0627\u0631 \u062F\u0641\u0627\u0639\u064A \u0635\u0644\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u062C\u0647\u0627\u062A \u0627\u0644\u0641\u0631\u062F\u064A\u0629 \u0648\u0627\u062D\u062F \u0644\u0648\u0627\u062D\u062F."
  },
  {
    id: "romero",
    nameAr: "\u0643\u0631\u064A\u0633\u062A\u064A\u0627\u0646 \u0631\u0648\u0645\u064A\u0631\u0648",
    nameEn: "Cristian Romero",
    wikiTitle: "Cristian Romero (footballer, born 1998)",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 84,
    clubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    previousClubAr: "\u0623\u062A\u0627\u0644\u0627\u0646\u062A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 17,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#132257",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0623\u0628\u0631\u0632 \u0645\u062F\u0627\u0641\u0639\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0634\u0631\u0627\u0633\u0629\u064B \u0648\u062A\u062F\u062E\u0644\u0627\u064B."
  },
  {
    id: "van-de-ven",
    nameAr: "\u0645\u064A\u0643\u064A \u0641\u0627\u0646 \u062F\u064A \u0641\u064A\u0646",
    nameEn: "Micky van de Ven",
    wikiTitle: "Micky van de Ven",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 82,
    clubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    previousClubAr: "\u0641\u0648\u0644\u0641\u0633\u0628\u0648\u0631\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 37,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#132257",
    kitPattern: "solid",
    summaryAr: "\u0623\u062D\u062F \u0623\u0633\u0631\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0641\u064A \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u063A \u0648\u0642\u062F\u0631\u0629 \u0645\u0630\u0647\u0644\u0629 \u0639\u0644\u0649 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0645\u0631\u062A\u062F\u0627\u062A."
  },
  {
    id: "akanji",
    nameAr: "\u0645\u0627\u0646\u0648\u064A\u0644 \u0623\u0643\u0627\u0646\u062C\u064A",
    nameEn: "Manuel Akanji",
    wikiTitle: "Manuel Akanji",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 83,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0648\u064A\u0633\u0631\u0627",
    nationalityCode: "CH",
    shirtNumber: 25,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062A\u0639\u062F\u062F \u0623\u062F\u0648\u0627\u0631 \u0648\u062B\u0642\u0629 \u0643\u0628\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649 \u0645\u0639 \u0627\u0644\u0633\u064A\u062A\u064A."
  },
  {
    id: "schlotterbeck",
    nameAr: "\u0646\u064A\u0643\u0648 \u0634\u0644\u0648\u062A\u0631\u0628\u064A\u0643",
    nameEn: "Nico Schlotterbeck",
    wikiTitle: "Nico Schlotterbeck",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 83,
    clubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    previousClubAr: "\u0641\u0631\u0627\u064A\u0628\u0648\u0631\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 4,
    kitPrimary: "#E8C52E",
    kitSecondary: "#181818",
    kitPattern: "solid",
    summaryAr: "\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u064A\u0633\u0627\u0631\u064A\u0629 \u062F\u0642\u064A\u0642\u0629 \u0648\u0642\u062A\u0627\u0644\u064A\u0629 \u0641\u064A \u0642\u0637\u0639 \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0628\u064A\u0646\u064A\u0629."
  },
  {
    id: "pavard",
    nameAr: "\u0628\u0646\u062C\u0627\u0645\u064A\u0646 \u0628\u0627\u0641\u0627\u0631\u062F",
    nameEn: "Benjamin Pavard",
    wikiTitle: "Benjamin Pavard",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 / \u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 83,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 28,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2018 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0628\u062E\u0628\u0631\u0629 \u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0643\u0628\u064A\u0631\u0629."
  },
  {
    id: "mazraoui",
    nameAr: "\u0646\u0635\u064A\u0631 \u0645\u0632\u0631\u0627\u0648\u064A",
    nameEn: "Noussair Mazraoui",
    wikiTitle: "Noussair Mazraoui",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646 / \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 82,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 3,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0645\u063A\u0631\u0628\u064A \u0645\u0647\u0627\u0631\u064A \u0648\u0630\u0643\u064A \u064A\u062C\u064A\u062F \u0627\u0644\u0644\u0639\u0628 \u0639\u0644\u0649 \u0643\u0644\u0627 \u0627\u0644\u0637\u0631\u0641\u064A\u0646."
  },
  {
    id: "aguerd",
    nameAr: "\u0646\u0627\u064A\u0641 \u0623\u0643\u0631\u062F",
    nameEn: "Nayef Aguerd",
    wikiTitle: "Nayef Aguerd",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 81,
    clubAr: "\u0631\u064A\u0627\u0644 \u0633\u0648\u0633\u064A\u062F\u0627\u062F",
    previousClubAr: "\u0648\u0633\u062A \u0647\u0627\u0645 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 21,
    kitPrimary: "#1A4E8A",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0623\u062D\u062F \u0623\u0639\u0645\u062F\u0629 \u062F\u0641\u0627\u0639 \u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0645\u063A\u0631\u0628\u064A \u0641\u064A \u0625\u0646\u062C\u0627\u0632 \u0645\u0648\u0646\u062F\u064A\u0627\u0644 2022."
  },
  {
    id: "calafiori",
    nameAr: "\u0631\u064A\u0643\u0627\u0631\u062F\u0648 \u0643\u0627\u0644\u0627\u0641\u064A\u0648\u0631\u064A",
    nameEn: "Riccardo Calafiori",
    wikiTitle: "Riccardo Calafiori",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631 / \u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    rating: 82,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0628\u0648\u0644\u0648\u0646\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 33,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0625\u064A\u0637\u0627\u0644\u064A \u062C\u0631\u064A\u0621 \u0641\u064A \u0627\u0644\u062A\u0642\u062F\u0645 \u0628\u0627\u0644\u0643\u0631\u0629 \u0648\u0627\u0644\u062A\u0633\u062F\u064A\u062F \u0645\u0646 \u062E\u0627\u0631\u062C \u0627\u0644\u0645\u0646\u0637\u0642\u0629."
  },
  {
    id: "james",
    nameAr: "\u0631\u064A\u0633 \u062C\u064A\u0645\u0633",
    nameEn: "Reece James",
    wikiTitle: "Reece James (footballer, born 1999)",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 83,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    previousClubAr: "\u0648\u064A\u063A\u0627\u0646 \u0623\u062B\u0644\u062A\u064A\u0643",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 24,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u062A\u0634\u064A\u0644\u0633\u064A \u0628\u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u0639\u0631\u0636\u064A\u0627\u062A \u062F\u0642\u064A\u0642\u0629 \u062D\u064A\u0646 \u064A\u0643\u0648\u0646 \u0641\u064A \u062C\u0627\u0647\u0632\u064A\u062A\u0647."
  }
];

// src/data/playersEuropeMidFwd.ts
var EUROPE_MID_FWD = [
  // ================= MIDFIELDERS (44) =================
  {
    id: "bellingham",
    nameAr: "\u062C\u0648\u062F \u0628\u064A\u0644\u064A\u0646\u063A\u0647\u0627\u0645",
    nameEn: "Jude Bellingham",
    wikiTitle: "Jude Bellingham",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    rating: 91,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 5,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0634\u0627\u0645\u0644 \u064A\u0633\u062C\u0644 \u0648\u064A\u0635\u0646\u0639\u060C \u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0648\u0627\u0644\u0644\u064A\u063A\u0627 \u0641\u064A \u0645\u0648\u0633\u0645\u0647 \u0627\u0644\u0623\u0648\u0644."
  },
  {
    id: "rodri",
    nameAr: "\u0631\u0648\u062F\u0631\u064A",
    nameEn: "Rodri",
    wikiTitle: "Rodri (footballer, born 1996)",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 91,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 16,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0641\u0627\u0626\u0632 \u0628\u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 2024\u060C \u0639\u0642\u0644 \u062E\u0637 \u0627\u0644\u0648\u0633\u0637 \u0627\u0644\u0623\u0648\u0644 \u0641\u064A \u0627\u0644\u0639\u0627\u0644\u0645."
  },
  {
    id: "de-bruyne",
    nameAr: "\u0643\u064A\u0641\u0646 \u062F\u064A \u0628\u0631\u0648\u064A\u0646",
    nameEn: "Kevin De Bruyne",
    wikiTitle: "Kevin De Bruyne",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 90,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0641\u0648\u0644\u0641\u0633\u0628\u0648\u0631\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0644\u062C\u064A\u0643\u0627",
    nationalityCode: "BE",
    shirtNumber: 17,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u0629 \u0648\u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u0642\u0627\u062A\u0644\u0629 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u063A."
  },
  {
    id: "valverde",
    nameAr: "\u0641\u064A\u062F\u064A\u0631\u064A\u0643\u0648 \u0641\u0627\u0644\u0641\u064A\u0631\u062F\u064A",
    nameEn: "Federico Valverde",
    wikiTitle: "Federico Valverde",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 89,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u062F\u064A\u0628\u0648\u0631\u062A\u064A\u0641\u0648 \u0644\u0627\u0643\u0648\u0631\u0648\u0646\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0648\u0631\u0648\u063A\u0648\u0627\u064A",
    nationalityCode: "UY",
    shirtNumber: 8,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0645\u062D\u0631\u0643 \u0644\u0627 \u064A\u0647\u062F\u0623 \u0628\u0644\u064A\u0627\u0642\u0629 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629 \u0648\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0635\u0627\u0631\u0648\u062E\u064A\u0629 \u0628\u0639\u064A\u062F\u0629 \u0627\u0644\u0645\u062F\u0649."
  },
  {
    id: "odegaard",
    nameAr: "\u0645\u0627\u0631\u062A\u0646 \u0623\u0648\u062F\u064A\u063A\u0627\u0631\u062F",
    nameEn: "Martin \xD8degaard",
    wikiTitle: "Martin \xD8degaard",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 89,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0646\u0631\u0648\u064A\u062C",
    nationalityCode: "NO",
    shirtNumber: 8,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0623\u0631\u0633\u0646\u0627\u0644 \u0648\u0645\u0647\u0646\u062F\u0633 \u0627\u0644\u0647\u062C\u0645\u0627\u062A \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0623\u0646\u064A\u0642\u0629 \u0648\u0631\u0624\u064A\u0629 \u062B\u0627\u0642\u0628\u0629."
  },
  {
    id: "pedri",
    nameAr: "\u0628\u064A\u062F\u0631\u064A",
    nameEn: "Pedri",
    wikiTitle: "Pedri",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 88,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0644\u0627\u0633 \u0628\u0627\u0644\u0645\u0627\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 8,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0648\u0647\u0628\u0629 \u0630\u0647\u0628\u064A\u0629 \u062A\u062A\u062D\u0643\u0645 \u0641\u064A \u0625\u064A\u0642\u0627\u0639 \u0627\u0644\u0644\u0639\u0628 \u0628\u0647\u062F\u0648\u0621 \u064A\u0630\u0643\u0651\u0631 \u0628\u0623\u0633\u0627\u0637\u064A\u0631 \u0628\u0631\u0634\u0644\u0648\u0646\u0629."
  },
  {
    id: "musiala",
    nameAr: "\u062C\u0645\u0627\u0644 \u0645\u0648\u0633\u064A\u0627\u0644\u0627",
    nameEn: "Jamal Musiala",
    wikiTitle: "Jamal Musiala",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    rating: 88,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 42,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0631\u0627\u0648\u063A\u0629 \u0627\u0646\u0633\u064A\u0627\u0628\u064A\u0629 \u0645\u062F\u0647\u0634\u0629 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u0636\u064A\u0642\u0629 \u0648\u0642\u062F\u0631\u0629 \u062A\u0647\u062F\u064A\u0641\u064A\u0629 \u0639\u0627\u0644\u064A\u0629."
  },
  {
    id: "wirtz",
    nameAr: "\u0641\u0644\u0648\u0631\u064A\u0627\u0646 \u0641\u064A\u0631\u062A\u0632",
    nameEn: "Florian Wirtz",
    wikiTitle: "Florian Wirtz",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    rating: 89,
    clubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    previousClubAr: "\u0643\u0648\u0644\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 10,
    kitPrimary: "#C61F25",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627 \u0648\u0646\u062C\u0645 \u0627\u0644\u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0644\u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646."
  },
  {
    id: "modric",
    nameAr: "\u0644\u0648\u0643\u0627 \u0645\u0648\u062F\u0631\u064A\u062A\u0634",
    nameEn: "Luka Modri\u0107",
    wikiTitle: "Luka Modri\u0107",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 88,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0631\u0648\u0627\u062A\u064A\u0627",
    nationalityCode: "HR",
    shirtNumber: 10,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 \u0648\u0635\u0627\u062D\u0628 \u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0627\u0644\u0633\u0627\u062D\u0631\u0629."
  },
  {
    id: "rice",
    nameAr: "\u062F\u064A\u0643\u0644\u0627\u0646 \u0631\u0627\u064A\u0633",
    nameEn: "Declan Rice",
    wikiTitle: "Declan Rice",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 87,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0648\u0633\u062A \u0647\u0627\u0645 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 41,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0648\u0629 \u0641\u064A \u0627\u0641\u062A\u0643\u0627\u0643 \u0627\u0644\u0643\u0631\u0627\u062A \u0648\u062A\u0642\u062F\u0645 \u0645\u0645\u062A\u0627\u0632 \u0628\u0627\u0644\u0643\u0631\u0629 \u0645\u0639 \u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0645\u0624\u062B\u0631\u0629."
  },
  {
    id: "bruno-fernandes",
    nameAr: "\u0628\u0631\u0648\u0646\u0648 \u0641\u064A\u0631\u0646\u0627\u0646\u062F\u064A\u0632",
    nameEn: "Bruno Fernandes",
    wikiTitle: "Bruno Fernandes",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 87,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0633\u0628\u0648\u0631\u062A\u064A\u0646\u063A \u0644\u0634\u0628\u0648\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 8,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0623\u0643\u062B\u0631 \u0635\u0646\u0627\u0639\u0629 \u0644\u0644\u0641\u0631\u0635 \u0648\u0631\u0648\u062D \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0648\u0644\u0649 \u0641\u064A \u0623\u0648\u0644\u062F \u062A\u0631\u0627\u0641\u0648\u0631\u062F."
  },
  {
    id: "bernardo-silva",
    nameAr: "\u0628\u0631\u0646\u0627\u0631\u062F\u0648 \u0633\u064A\u0644\u0641\u0627",
    nameEn: "Bernardo Silva",
    wikiTitle: "Bernardo Silva",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 / \u062C\u0646\u0627\u062D",
    tier: "star",
    rating: 88,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0645\u0648\u0646\u0627\u0643\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 20,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0630\u0643\u0627\u0621 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A \u0648\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0643\u0631\u0629 \u0644\u0627 \u064A\u0636\u0627\u0647\u0649 \u062A\u062D\u062A \u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u0639\u0627\u0644\u064A."
  },
  {
    id: "barella",
    nameAr: "\u0646\u064A\u0643\u0648\u0644\u0648 \u0628\u0627\u0631\u064A\u0644\u0627",
    nameEn: "Nicol\xF2 Barella",
    wikiTitle: "Nicol\xF2 Barella",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 87,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0643\u0627\u0644\u064A\u0627\u0631\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 23,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u062F\u064A\u0646\u0627\u0645\u0648 \u0648\u0633\u0637 \u0625\u064A\u0637\u0627\u0644\u064A\u0627 \u0628\u0644\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u0644\u0645\u0633\u0627\u062A \u062D\u0627\u0633\u0645\u0629 \u0641\u064A \u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648."
  },
  {
    id: "palmer",
    nameAr: "\u0643\u0648\u0644 \u0628\u0627\u0644\u0645\u0631",
    nameEn: "Cole Palmer",
    wikiTitle: "Cole Palmer",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    rating: 87,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 20,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0631\u0648\u062F \u0623\u0639\u0635\u0627\u0628 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A \u0623\u0645\u0627\u0645 \u0627\u0644\u0645\u0631\u0645\u0649 \u0648\u063A\u0632\u0627\u0631\u0629 \u0641\u064A \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0648\u0627\u0644\u0635\u0646\u0627\u0639\u0629."
  },
  {
    id: "foden",
    nameAr: "\u0641\u064A\u0644 \u0641\u0648\u062F\u064A\u0646",
    nameEn: "Phil Foden",
    wikiTitle: "Phil Foden",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A / \u062C\u0646\u0627\u062D",
    tier: "star",
    rating: 88,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 47,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 2024 \u0628\u0645\u0647\u0627\u0631\u0629 \u0648\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0630\u0647\u0644."
  },
  {
    id: "camavinga",
    nameAr: "\u0625\u062F\u0648\u0627\u0631\u062F\u0648 \u0643\u0627\u0645\u0627\u0641\u064A\u0646\u063A\u0627",
    nameEn: "Eduardo Camavinga",
    wikiTitle: "Eduardo Camavinga",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 85,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0631\u064A\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 6,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u062D\u064A\u0648\u064A\u0629 \u0648\u0634\u062C\u0627\u0639\u0629 \u0641\u064A \u0627\u0633\u062A\u062E\u0644\u0627\u0635 \u0627\u0644\u0643\u0631\u0629 \u0648\u062A\u0639\u062F\u062F \u0645\u0631\u0627\u0643\u0632 \u0645\u062B\u064A\u0631 \u0644\u0644\u0625\u0639\u062C\u0627\u0628."
  },
  {
    id: "tchouameni",
    nameAr: "\u0623\u0648\u0631\u064A\u0644\u064A\u0646 \u062A\u0634\u0648\u0627\u0645\u064A\u0646\u064A",
    nameEn: "Aur\xE9lien Tchouam\xE9ni",
    wikiTitle: "Aur\xE9lien Tchouam\xE9ni",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 85,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0645\u0648\u0646\u0627\u0643\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 14,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u0648\u062A\u063A\u0637\u064A\u0629 \u0645\u0645\u062A\u0627\u0632\u0629 \u0623\u0645\u0627\u0645 \u062E\u0637 \u0627\u0644\u062F\u0641\u0627\u0639 \u0645\u0639 \u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0642\u0648\u064A\u0629."
  },
  {
    id: "kimmich",
    nameAr: "\u064A\u0648\u0634\u0648\u0627 \u0643\u064A\u0645\u064A\u0634",
    nameEn: "Joshua Kimmich",
    wikiTitle: "Joshua Kimmich",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632 / \u0638\u0647\u064A\u0631",
    tier: "star",
    rating: 87,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 6,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0639\u0642\u0644 \u0642\u064A\u0627\u062F\u064A \u0641\u064A \u0627\u0644\u0645\u0644\u0639\u0628 \u0648\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0642\u0637\u0631\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u062F\u0642\u0629."
  },
  {
    id: "mac-allister",
    nameAr: "\u0623\u0644\u064A\u0643\u0633\u064A\u0633 \u0645\u0627\u0643 \u0623\u0644\u064A\u0633\u062A\u0631",
    nameEn: "Alexis Mac Allister",
    wikiTitle: "Alexis Mac Allister",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 86,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0628\u0631\u0627\u064A\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 10,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0635\u0627\u062D\u0628 \u0630\u0643\u0627\u0621 \u0643\u0628\u064A\u0631 \u0641\u064A \u062A\u062F\u0648\u064A\u0631 \u0627\u0644\u0643\u0631\u0629 \u0648\u0635\u0646\u0627\u0639\u0629 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A."
  },
  {
    id: "vitinha",
    nameAr: "\u0641\u064A\u062A\u064A\u0646\u064A\u0627",
    nameEn: "Vitinha",
    wikiTitle: "Vitinha (footballer, born February 2000)",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0628\u0648\u0631\u062A\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 17,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0645\u0627\u064A\u0633\u062A\u0631\u0648 \u0648\u0633\u0637 \u0628\u0627\u0631\u064A\u0633 \u0628\u0631\u0634\u0627\u0642\u0629 \u0641\u064A \u0627\u0644\u062A\u062D\u0631\u0643 \u0648\u062F\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0641\u064A \u0627\u0644\u062A\u0645\u0631\u064A\u0631."
  },
  {
    id: "de-jong",
    nameAr: "\u0641\u0631\u064A\u0646\u0643\u064A \u062F\u064A \u064A\u0648\u0646\u063A",
    nameEn: "Frenkie de Jong",
    wikiTitle: "Frenkie de Jong",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0623\u064A\u0627\u0643\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 21,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0641\u0636\u0644 \u062D\u0627\u0645\u0644 \u0643\u0631\u0629 \u0645\u0646 \u0627\u0644\u062E\u0644\u0641 \u0648\u0643\u0627\u0633\u0631 \u062E\u0637\u0648\u0637 \u0627\u0644\u0636\u063A\u0637 \u0628\u0627\u0644\u0627\u0646\u0637\u0644\u0627\u0642\u0627\u062A \u0627\u0644\u0630\u0643\u064A\u0629."
  },
  {
    id: "calhanoglu",
    nameAr: "\u0647\u0627\u0643\u0627\u0646 \u062A\u0634\u0627\u0644\u0647\u0627\u0646 \u0623\u0648\u063A\u0644\u0648",
    nameEn: "Hakan \xC7alhano\u011Flu",
    wikiTitle: "Hakan \xC7alhano\u011Flu",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    rating: 86,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u062A\u0631\u0643\u064A\u0627",
    nationalityCode: "TR",
    shirtNumber: 20,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0645\u062A\u062E\u0635\u0635 \u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629 \u0648\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062C\u0632\u0627\u0621 \u0648\u0645\u0648\u0632\u0639 \u0627\u0644\u0644\u0639\u0628 \u0627\u0644\u0623\u0648\u0644 \u0641\u064A \u0627\u0644\u0625\u0646\u062A\u0631."
  },
  {
    id: "gundogan",
    nameAr: "\u0625\u0644\u0643\u0627\u064A \u063A\u0648\u0646\u062F\u0648\u063A\u0627\u0646",
    nameEn: "\u0130lkay G\xFCndo\u011Fan",
    wikiTitle: "\u0130lkay G\xFCndo\u011Fan",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 85,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 19,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629\u060C \u062E\u0628\u064A\u0631 \u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u062D\u0627\u0633\u0645\u0629 \u0641\u064A \u0623\u0645\u062A\u0627\u0631 \u0627\u0644\u062D\u0633\u0645."
  },
  {
    id: "gavi",
    nameAr: "\u063A\u0627\u0641\u064A",
    nameEn: "Gavi",
    wikiTitle: "Gavi (footballer)",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0644\u0627\u0645\u0627\u0633\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 6,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0645\u0627\u0633 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A \u0648\u0636\u063A\u0637 \u0634\u0631\u0633 \u0645\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0645\u0647\u0627\u0631\u0629 \u062A\u0643\u062A\u064A\u0643\u064A\u0629 \u0639\u0627\u0644\u064A\u0629."
  },
  {
    id: "dani-olmo",
    nameAr: "\u062F\u0627\u0646\u064A \u0623\u0648\u0644\u0645\u0648",
    nameEn: "Dani Olmo",
    wikiTitle: "Dani Olmo",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 85,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 20,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0647\u062F\u0627\u0641 \u064A\u0648\u0631\u0648 2024\u060C \u062A\u062D\u0631\u0643\u0627\u062A \u0630\u0643\u064A\u0629 \u0628\u064A\u0646 \u0627\u0644\u062E\u0637\u0648\u0637 \u0648\u0625\u0646\u0647\u0627\u0621 \u062F\u0642\u064A\u0642."
  },
  {
    id: "xhaka",
    nameAr: "\u063A\u0631\u0627\u0646\u064A\u062A \u062A\u0634\u0627\u0643\u0627",
    nameEn: "Granit Xhaka",
    wikiTitle: "Granit Xhaka",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 85,
    clubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    previousClubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0648\u064A\u0633\u0631\u0627",
    nationalityCode: "CH",
    shirtNumber: 34,
    kitPrimary: "#C61F25",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u062E\u0637 \u0627\u0644\u0648\u0633\u0637 \u0641\u064A \u0645\u0648\u0633\u0645 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0628\u062B\u0628\u0627\u062A \u0648\u0634\u062E\u0635\u064A\u0629 \u0642\u0648\u064A\u0629."
  },
  {
    id: "szoboszlai",
    nameAr: "\u062F\u0648\u0645\u064A\u0646\u064A\u0643 \u0633\u0648\u0628\u0648\u0633\u0644\u0627\u064A",
    nameEn: "Dominik Szoboszlai",
    wikiTitle: "Dominik Szoboszlai",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u062C\u0631",
    nationalityCode: "HU",
    shirtNumber: 8,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0644\u064A\u0627\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0642\u0648\u064A\u0629 \u0645\u0646 \u062E\u0627\u0631\u062C \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062C\u0632\u0627\u0621."
  },
  {
    id: "enzo-fernandez",
    nameAr: "\u0625\u0646\u0632\u0648 \u0641\u064A\u0631\u0646\u0627\u0646\u062F\u064A\u0632",
    nameEn: "Enzo Fern\xE1ndez",
    wikiTitle: "Enzo Fern\xE1ndez",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 84,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 8,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0634\u0627\u0628 \u0641\u064A \u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0642\u0637\u0631 \u0628\u062F\u0642\u0629 \u0639\u0627\u0644\u064A\u0629 \u0641\u064A \u0627\u0644\u062A\u0645\u0631\u064A\u0631 \u0627\u0644\u0637\u0648\u064A\u0644."
  },
  {
    id: "caicedo",
    nameAr: "\u0645\u0648\u064A\u0633\u064A\u0633 \u0643\u0627\u064A\u0633\u064A\u062F\u0648",
    nameEn: "Mois\xE9s Caicedo",
    wikiTitle: "Mois\xE9s Caicedo",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 83,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    previousClubAr: "\u0628\u0631\u0627\u064A\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0625\u0643\u0648\u0627\u062F\u0648\u0631",
    nationalityCode: "EC",
    shirtNumber: 25,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0642\u0627\u062A\u0644 \u0641\u064A \u0648\u0633\u0637 \u0627\u0644\u0645\u0644\u0639\u0628 \u064A\u063A\u0637\u064A \u0645\u0633\u0627\u062D\u0627\u062A \u0634\u0627\u0633\u0639\u0629 \u0648\u064A\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u062A\u062F\u0627\u062A."
  },
  {
    id: "bruno-guimaraes",
    nameAr: "\u0628\u0631\u0648\u0646\u0648 \u063A\u064A\u0645\u0627\u0631\u064A\u0634",
    nameEn: "Bruno Guimar\xE3es",
    wikiTitle: "Bruno Guimar\xE3es",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 85,
    clubAr: "\u0646\u064A\u0648\u0643\u0627\u0633\u0644 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0644\u064A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 39,
    kitPrimary: "#1A1A1A",
    kitSecondary: "#F2F2F2",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0632\u064A\u062C \u0645\u0646 \u0627\u0644\u0634\u0631\u0627\u0633\u0629 \u0627\u0644\u062F\u0641\u0627\u0639\u064A\u0629 \u0648\u0627\u0644\u0644\u0645\u0633\u0629 \u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644\u064A\u0629 \u0641\u064A \u0648\u0633\u0637 \u0627\u0644\u0645\u064A\u062F\u0627\u0646."
  },
  {
    id: "reijnders",
    nameAr: "\u062A\u064A\u062C\u0627\u0646\u064A \u0631\u0627\u064A\u0646\u062F\u0631\u0632",
    nameEn: "Tijjani Reijnders",
    wikiTitle: "Tijjani Reijnders",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0623\u0644\u0643\u0645\u0627\u0631",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 14,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0646\u0633\u064A\u0627\u0628\u064A\u0629 \u0641\u064A \u0627\u0644\u0631\u0643\u0636 \u0628\u0627\u0644\u0643\u0631\u0629 \u0648\u0645\u0633\u0627\u0647\u0645\u0629 \u0648\u0627\u0636\u062D\u0629 \u0641\u064A \u0627\u0644\u062B\u0644\u062B \u0627\u0644\u0623\u062E\u064A\u0631."
  },
  {
    id: "zaire-emery",
    nameAr: "\u0648\u0627\u0631\u0646 \u0632\u0627\u0626\u064A\u0631 \u0625\u064A\u0645\u0631\u064A",
    nameEn: "Warren Za\xEFre-Emery",
    wikiTitle: "Warren Za\xEFre-Emery",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 82,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0628\u0627\u0631\u064A\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 33,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0645\u0648\u0647\u0628\u0629 \u0634\u0627\u0628\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u0628\u062F\u0646\u064A\u0627\u064B \u0648\u0641\u0646\u064A\u0627\u064B \u0641\u064A \u062E\u0637 \u0648\u0633\u0637 \u0628\u0627\u0631\u064A\u0633."
  },
  {
    id: "gravenberch",
    nameAr: "\u0631\u064A\u0627\u0646 \u063A\u0631\u0627\u0641\u064A\u0646\u0628\u064A\u0631\u0634",
    nameEn: "Ryan Gravenberch",
    wikiTitle: "Ryan Gravenberch",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 83,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 38,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062A\u0623\u0644\u0642 \u0644\u0627\u0641\u062A \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u0627\u0646 \u0628\u0627\u0644\u0643\u0631\u0629 \u0648\u0643\u0633\u0631 \u0627\u0644\u0636\u063A\u0637 \u0641\u064A \u0648\u0633\u0637 \u0644\u064A\u0641\u0631\u0628\u0648\u0644."
  },
  {
    id: "casemiro",
    nameAr: "\u0643\u0627\u0633\u064A\u0645\u064A\u0631\u0648",
    nameEn: "Casemiro",
    wikiTitle: "Casemiro",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 84,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 18,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 5 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0648\u062E\u0628\u0631\u0629 \u062F\u0641\u0627\u0639\u064A\u0629 \u0636\u062E\u0645\u0629 \u0623\u0645\u0627\u0645 \u0627\u0644\u0645\u0631\u0645\u0649."
  },
  {
    id: "maddison",
    nameAr: "\u062C\u064A\u0645\u0633 \u0645\u0627\u062F\u064A\u0633\u0648\u0646",
    nameEn: "James Maddison",
    wikiTitle: "James Maddison",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "alt",
    rating: 83,
    clubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    previousClubAr: "\u0644\u064A\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#132257",
    kitPattern: "solid",
    summaryAr: "\u0644\u0645\u0633\u0629 \u0641\u0646\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u0625\u062A\u0642\u0627\u0646 \u0644\u0644\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062D\u0631\u0629 \u0648\u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u0628\u064A\u0646\u064A\u0629."
  },
  {
    id: "de-paul",
    nameAr: "\u0631\u0648\u062F\u0631\u064A\u063A\u0648 \u062F\u064A \u0628\u0648\u0644",
    nameEn: "Rodrigo De Paul",
    wikiTitle: "Rodrigo De Paul",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0623\u0648\u062F\u064A\u0646\u064A\u0632\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 5,
    kitPrimary: "#C62828",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0645\u062D\u0627\u0631\u0628 \u0648\u0633\u0637 \u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0643\u0648\u0628\u0627 \u0623\u0645\u0631\u064A\u0643\u0627."
  },
  {
    id: "koke",
    nameAr: "\u0643\u0648\u0643\u064A",
    nameEn: "Koke",
    wikiTitle: "Koke (footballer, born 1992)",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 82,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0623\u062A\u0644\u062A\u064A\u0643\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 6,
    kitPrimary: "#C62828",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0642\u0627\u0626\u062F \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0644\u0623\u062A\u0644\u062A\u064A\u060C \u0627\u0646\u0636\u0628\u0627\u0637 \u062A\u0643\u062A\u064A\u0643\u064A \u0648\u062E\u0628\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0643\u0628\u0631\u0649."
  },
  {
    id: "fabian-ruiz",
    nameAr: "\u0641\u0627\u0628\u064A\u0627\u0646 \u0631\u0648\u064A\u0632",
    nameEn: "Fabi\xE1n Ruiz",
    wikiTitle: "Fabi\xE1n Ruiz",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0646\u0627\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 8,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u062A\u0623\u0644\u0642 \u0628\u0627\u0647\u0631 \u0641\u064A \u062A\u062A\u0648\u064A\u062C \u0625\u0633\u0628\u0627\u0646\u064A\u0627 \u0628\u064A\u0648\u0631\u0648 2024 \u0628\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u064A\u0633\u0627\u0631\u064A\u0629 \u0645\u062A\u0642\u0646\u0629."
  },
  {
    id: "joao-neves",
    nameAr: "\u062C\u0648\u0627\u0648 \u0646\u064A\u0641\u064A\u0632",
    nameEn: "Jo\xE3o Neves",
    wikiTitle: "Jo\xE3o Neves",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 87,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0634\u0627\u0628 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A \u0641\u064A \u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0643\u0631\u0629 \u0648\u0635\u0646\u0627\u0639\u0629 \u0627\u0644\u0625\u064A\u0642\u0627\u0639 \u0628\u0630\u0643\u0627\u0621 \u0639\u0627\u0644\u064D."
  },
  {
    id: "bennacer",
    nameAr: "\u0625\u0633\u0645\u0627\u0639\u064A\u0644 \u0628\u0646 \u0646\u0627\u0635\u0631",
    nameEn: "Isma\xEBl Bennacer",
    wikiTitle: "Isma\xEBl Bennacer",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0625\u0645\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631",
    nationalityCode: "DZ",
    shirtNumber: 4,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0623\u0645\u0645 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 2019\u060C \u0645\u062D\u0631\u0643 \u0648\u0633\u0637 \u0627\u0644\u062C\u0632\u0627\u0626\u0631 \u0648\u0645\u064A\u0644\u0627\u0646."
  },
  {
    id: "amrabat",
    nameAr: "\u0633\u0641\u064A\u0627\u0646 \u0623\u0645\u0631\u0627\u0628\u0637",
    nameEn: "Sofyan Amrabat",
    wikiTitle: "Sofyan Amrabat",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    rating: 82,
    clubAr: "\u0641\u0646\u0631\u0628\u062E\u0634\u0629",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u062A\u0631\u0643\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 34,
    kitPrimary: "#16295A",
    kitSecondary: "#E7C11A",
    kitPattern: "stripes",
    summaryAr: "\u0623\u064A\u0642\u0648\u0646\u0629 \u0648\u0633\u0637 \u0627\u0644\u0645\u063A\u0631\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0628\u0642\u062A\u0627\u0644\u064A\u0629 \u0644\u0627 \u062A\u062A\u0648\u0642\u0641."
  },
  {
    id: "ounahi",
    nameAr: "\u0639\u0632 \u0627\u0644\u062F\u064A\u0646 \u0623\u0648\u0646\u0627\u062D\u064A",
    nameEn: "Azzedine Ounahi",
    wikiTitle: "Azzedine Ounahi",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 81,
    clubAr: "\u0628\u0627\u0646\u0627\u062B\u064A\u0646\u0627\u064A\u0643\u0648\u0633",
    previousClubAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 8,
    kitPrimary: "#0E6B3A",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0641\u0627\u062C\u0623\u0629 \u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0642\u0637\u0631 \u0628\u062E\u0641\u062A\u0647 \u0648\u0645\u0631\u0627\u0648\u063A\u0627\u062A\u0647 \u0627\u0644\u0623\u0646\u064A\u0642\u0629 \u0641\u064A \u0627\u0644\u0648\u0633\u0637."
  },
  {
    id: "brahim-diaz",
    nameAr: "\u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u062F\u064A\u0627\u0632",
    nameEn: "Brahim D\xEDaz",
    wikiTitle: "Brahim D\xEDaz",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A / \u062C\u0646\u0627\u062D",
    tier: "star",
    rating: 84,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0645\u063A\u0631\u0628",
    nationalityCode: "MA",
    shirtNumber: 21,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0645\u063A\u0631\u0628\u064A \u0628\u0627\u0631\u0639 \u0628\u0643\u0644\u062A\u0627 \u0627\u0644\u0642\u062F\u0645\u064A\u0646 \u0648\u0635\u0627\u062D\u0628 \u0623\u0647\u062F\u0627\u0641 \u062D\u0627\u0633\u0645\u0629 \u0645\u0639 \u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F."
  },
  {
    id: "kovacic",
    nameAr: "\u0645\u0627\u062A\u064A\u0648 \u0643\u0648\u0641\u0627\u0633\u064A\u062A\u0634",
    nameEn: "Mateo Kova\u010Di\u0107",
    wikiTitle: "Mateo Kova\u010Di\u0107",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0631\u0648\u0627\u062A\u064A\u0627",
    nationalityCode: "HR",
    shirtNumber: 8,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u062A\u0648\u062C \u0628\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 4 \u0645\u0631\u0627\u062A \u0648\u062E\u0628\u064A\u0631 \u0627\u0644\u0627\u0646\u0637\u0644\u0627\u0642 \u0628\u0627\u0644\u0643\u0631\u0629 \u0645\u0646 \u0627\u0644\u0648\u0633\u0637."
  },
  // ================= FORWARDS (44) =================
  {
    id: "mbappe",
    nameAr: "\u0643\u064A\u0644\u064A\u0627\u0646 \u0645\u0628\u0627\u0628\u064A",
    nameEn: "Kylian Mbapp\xE9",
    wikiTitle: "Kylian Mbapp\xE9",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 93,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 9,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0647\u062F\u0627\u0641 \u0645\u0648\u0646\u062F\u064A\u0627\u0644 2022\u060C \u0633\u0631\u0639\u0629 \u0627\u0646\u0641\u062C\u0627\u0631\u064A\u0629 \u0648\u0625\u0646\u0647\u0627\u0621 \u0642\u0627\u062A\u0644."
  },
  {
    id: "haaland",
    nameAr: "\u0625\u064A\u0631\u0644\u064A\u0646\u063A \u0647\u0627\u0644\u0627\u0646\u062F",
    nameEn: "Erling Haaland",
    wikiTitle: "Erling Haaland",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 92,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0646\u0631\u0648\u064A\u062C",
    nationalityCode: "NO",
    shirtNumber: 9,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0622\u0644\u0629 \u062A\u0647\u062F\u064A\u0641 \u0642\u064A\u0627\u0633\u064A\u0629\u060C \u0635\u0627\u062D\u0628 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u064A\u0627\u0633\u064A \u0644\u0644\u0623\u0647\u062F\u0627\u0641 \u0641\u064A \u0645\u0648\u0633\u0645 \u0628\u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u063A."
  },
  {
    id: "vinicius",
    nameAr: "\u0641\u064A\u0646\u064A\u0633\u064A\u0648\u0633 \u062C\u0648\u0646\u064A\u0648\u0631",
    nameEn: "Vin\xEDcius J\xFAnior",
    wikiTitle: "Vin\xEDcius J\xFAnior",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 92,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0641\u0644\u0627\u0645\u0646\u063A\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 7,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0645\u0633\u062C\u0644 \u0641\u064A \u0646\u0647\u0627\u0626\u064A\u064A \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644\u060C \u0623\u062E\u0637\u0631 \u0645\u0631\u0627\u0648\u063A \u0639\u0644\u0649 \u0627\u0644\u062C\u0628\u0647\u0629 \u0627\u0644\u064A\u0633\u0631\u0649."
  },
  {
    id: "salah",
    nameAr: "\u0645\u062D\u0645\u062F \u0635\u0644\u0627\u062D",
    nameEn: "Mohamed Salah",
    wikiTitle: "Mohamed Salah",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 91,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0631\u0648\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 11,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0645\u0644\u0643 \u0627\u0644\u0645\u0635\u0631\u064A \u0648\u0623\u0633\u0637\u0648\u0631\u0629 \u0644\u064A\u0641\u0631\u0628\u0648\u0644\u060C \u0647\u062F\u0627\u0641 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0639\u062F\u0629 \u0645\u0631\u0627\u062A."
  },
  {
    id: "yamal",
    nameAr: "\u0644\u0627\u0645\u064A\u0646 \u064A\u0627\u0645\u0627\u0644",
    nameEn: "Lamine Yamal",
    wikiTitle: "Lamine Yamal",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 89,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0644\u0627\u0645\u0627\u0633\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 19,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0635\u063A\u0631 \u0646\u062C\u0645 \u064A\u062A\u0648\u062C \u0628\u064A\u0648\u0631\u0648 2024\u060C \u0645\u0648\u0647\u0628\u0629 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629 \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0633\u0627\u062D\u0631\u0629."
  },
  {
    id: "kane",
    nameAr: "\u0647\u0627\u0631\u064A \u0643\u064A\u0646",
    nameEn: "Harry Kane",
    wikiTitle: "Harry Kane",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 90,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 9,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0625\u0646\u062C\u0644\u062A\u0631\u0627 \u0648\u0627\u0644\u062D\u0630\u0627\u0621 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A \u0628\u0644\u0645\u0633\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629."
  },
  {
    id: "lewandowski",
    nameAr: "\u0631\u0648\u0628\u0631\u062A \u0644\u064A\u0641\u0627\u0646\u062F\u0648\u0641\u0633\u0643\u064A",
    nameEn: "Robert Lewandowski",
    wikiTitle: "Robert Lewandowski",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 89,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "PL",
    shirtNumber: 9,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0623\u062D\u062F \u0623\u0639\u0638\u0645 \u0627\u0644\u0647\u062F\u0627\u0641\u064A\u0646 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644\u060C \u062A\u0645\u0631\u0643\u0632 \u0648\u0625\u0646\u0647\u0627\u0621 \u0645\u062B\u0627\u0644\u064A."
  },
  {
    id: "saka",
    nameAr: "\u0628\u0648\u0643\u0627\u064A\u0648 \u0633\u0627\u0643\u0627",
    nameEn: "Bukayo Saka",
    wikiTitle: "Bukayo Saka",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 88,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0623\u0631\u0633\u0646\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 7,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0623\u0631\u0633\u0646\u0627\u0644 \u0627\u0644\u0623\u0648\u0644 \u0628\u0641\u0627\u0639\u0644\u064A\u0629 \u062B\u0627\u0628\u062A\u0629 \u0641\u064A \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0648\u0627\u0644\u0635\u0646\u0627\u0639\u0629."
  },
  {
    id: "lautaro",
    nameAr: "\u0644\u0627\u0648\u062A\u0627\u0631\u0648 \u0645\u0627\u0631\u062A\u064A\u0646\u064A\u0632",
    nameEn: "Lautaro Mart\xEDnez",
    wikiTitle: "Lautaro Mart\xEDnez",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 89,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0631\u0627\u0633\u064A\u0646\u063A \u0643\u0644\u0648\u0628",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 10,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0627\u0626\u062F \u0627\u0644\u0625\u0646\u062A\u0631 \u0648\u0647\u062F\u0627\u0641 \u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648 \u0648\u0643\u0648\u0628\u0627 \u0623\u0645\u0631\u064A\u0643\u0627 \u0628\u0642\u062A\u0627\u0644\u064A\u0629 \u0647\u062C\u0648\u0645\u064A\u0629 \u0639\u0627\u0644\u064A\u0629."
  },
  {
    id: "griezmann",
    nameAr: "\u0623\u0646\u0637\u0648\u0627\u0646 \u063A\u0631\u064A\u0632\u0645\u0627\u0646",
    nameEn: "Antoine Griezmann",
    wikiTitle: "Antoine Griezmann",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "star",
    rating: 88,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 7,
    kitPrimary: "#C62828",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F \u0648\u0630\u0643\u0627\u0621 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A \u0641\u064A \u0631\u0628\u0637 \u0627\u0644\u0644\u0639\u0628."
  },
  {
    id: "raphinha",
    nameAr: "\u0631\u0627\u0641\u064A\u0646\u064A\u0627",
    nameEn: "Raphinha",
    wikiTitle: "Raphinha (footballer, born December 1996)",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646 / \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 87,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    previousClubAr: "\u0644\u064A\u062F\u0632 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 11,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0636\u063A\u0637 \u0639\u0627\u0644\u064D \u0648\u0633\u0631\u0639\u0629 \u0648\u0627\u0646\u0641\u062C\u0627\u0631 \u062A\u0647\u062F\u064A\u0641\u064A \u0644\u0627\u0641\u062A \u0628\u0642\u0645\u064A\u0635 \u0628\u0631\u0634\u0644\u0648\u0646\u0629."
  },
  {
    id: "rodrygo",
    nameAr: "\u0631\u0648\u062F\u0631\u064A\u063A\u0648",
    nameEn: "Rodrygo",
    wikiTitle: "Rodrygo",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 87,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0633\u0627\u0646\u062A\u0648\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 11,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0645\u062A\u062E\u0635\u0635 \u0627\u0644\u0644\u064A\u0627\u0644\u064A \u0627\u0644\u0643\u0628\u0631\u0649 \u0648\u0627\u0644\u0623\u0647\u062F\u0627\u0641 \u0627\u0644\u062F\u0631\u0627\u0645\u064A\u0629 \u0641\u064A \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "rafael-leao",
    nameAr: "\u0631\u0627\u0641\u0627\u0626\u064A\u0644 \u0644\u064A\u0627\u0648",
    nameEn: "Rafael Le\xE3o",
    wikiTitle: "Rafael Le\xE3o",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 87,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0644\u064A\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
    nationalityCode: "PT",
    shirtNumber: 10,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0645\u0630\u0647\u0644\u0629 \u0648\u0642\u0648\u0629 \u0627\u062E\u062A\u0631\u0627\u0642 \u062C\u0639\u0644\u062A\u0647 \u0646\u062C\u0645 \u062A\u062A\u0648\u064A\u062C \u0645\u064A\u0644\u0627\u0646 \u0628\u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648."
  },
  {
    id: "son",
    nameAr: "\u0633\u0648\u0646 \u0647\u064A\u0648\u0646\u063A \u0645\u064A\u0646",
    nameEn: "Son Heung-min",
    wikiTitle: "Son Heung-min",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0645\u0647\u0627\u062C\u0645",
    tier: "star",
    rating: 87,
    clubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    previousClubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0648\u0631\u064A\u0627 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629",
    nationalityCode: "KR",
    shirtNumber: 7,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#132257",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u062A\u0648\u062A\u0646\u0647\u0627\u0645\u060C \u0625\u062A\u0642\u0627\u0646 \u062A\u0627\u0645 \u0644\u0644\u062A\u0633\u062F\u064A\u062F \u0628\u0627\u0644\u0642\u062F\u0645\u064A\u0646 \u0648\u0647\u062F\u0651\u0627\u0641 \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u063A \u0633\u0627\u0628\u0642\u0627\u064B."
  },
  {
    id: "dembele",
    nameAr: "\u0639\u062B\u0645\u0627\u0646 \u062F\u064A\u0645\u0628\u064A\u0644\u064A",
    nameEn: "Ousmane Demb\xE9l\xE9",
    wikiTitle: "Ousmane Demb\xE9l\xE9",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 10,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0648\u0645\u0631\u0627\u0648\u063A\u0629 \u0628\u0643\u0644\u062A\u0627 \u0627\u0644\u0642\u062F\u0645\u064A\u0646\u060C \u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2018 \u0645\u0639 \u0641\u0631\u0646\u0633\u0627."
  },
  {
    id: "nico-williams",
    nameAr: "\u0646\u064A\u0643\u0648 \u0648\u064A\u0644\u064A\u0627\u0645\u0632",
    nameEn: "Nico Williams",
    wikiTitle: "Nico Williams",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 86,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643 \u0628\u064A\u0644\u0628\u0627\u0648",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0628\u064A\u0644\u0628\u0627\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 10,
    kitPrimary: "#D1242B",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0646\u062C\u0645 \u0646\u0647\u0627\u0626\u064A \u064A\u0648\u0631\u0648 2024\u060C \u0627\u0646\u0637\u0644\u0627\u0642\u0627\u062A \u062E\u0627\u0637\u0641\u0629 \u0639\u0644\u0649 \u0627\u0644\u062E\u0637 \u0627\u0644\u062C\u0627\u0646\u0628\u064A."
  },
  {
    id: "kvaratskhelia",
    nameAr: "\u062E\u0641\u064A\u062A\u0634\u0627 \u0643\u0641\u0627\u0631\u0627\u062A\u0633\u062E\u064A\u0644\u064A\u0627",
    nameEn: "Khvicha Kvaratskhelia",
    wikiTitle: "Khvicha Kvaratskhelia",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    rating: 86,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0646\u0627\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u062C\u0648\u0631\u062C\u064A\u0627",
    nationalityCode: "GE",
    shirtNumber: 7,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0633\u0627\u062D\u0631 \u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u0623\u064A\u0633\u0631 \u0648\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A 2023."
  },
  {
    id: "julian-alvarez",
    nameAr: "\u062E\u0648\u0644\u064A\u0627\u0646 \u0623\u0644\u0641\u0627\u0631\u064A\u0632",
    nameEn: "Juli\xE1n \xC1lvarez",
    wikiTitle: "Juli\xE1n \xC1lvarez",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 86,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 19,
    kitPrimary: "#C62828",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0642\u0642 \u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0648\u0643\u0648\u0628\u0627 \u0623\u0645\u0631\u064A\u0643\u0627 \u0648\u0647\u0648 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0645\u0633\u064A\u0631\u062A\u0647."
  },
  {
    id: "osimhen",
    nameAr: "\u0641\u064A\u0643\u062A\u0648\u0631 \u0623\u0648\u0633\u064A\u0645\u064A\u0646",
    nameEn: "Victor Osimhen",
    wikiTitle: "Victor Osimhen",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 87,
    clubAr: "\u063A\u0644\u0637\u0629 \u0633\u0631\u0627\u064A",
    previousClubAr: "\u0646\u0627\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0646\u064A\u062C\u064A\u0631\u064A\u0627",
    nationalityCode: "NG",
    shirtNumber: 45,
    kitPrimary: "#A31621",
    kitSecondary: "#E7B422",
    kitPattern: "halves",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0623\u0641\u0631\u064A\u0642\u064A 2023 \u0648\u0647\u062F\u0627\u0641 \u0646\u0627\u0628\u0648\u0644\u064A \u0641\u064A \u0645\u0648\u0633\u0645 \u0627\u0644\u0644\u0642\u0628 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A."
  },
  {
    id: "isak",
    nameAr: "\u0623\u0644\u0643\u0633\u0646\u062F\u0631 \u0625\u064A\u0632\u0627\u0643",
    nameEn: "Alexander Isak",
    wikiTitle: "Alexander Isak",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    rating: 86,
    clubAr: "\u0646\u064A\u0648\u0643\u0627\u0633\u0644 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0633\u0648\u0633\u064A\u062F\u0627\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0633\u0648\u064A\u062F",
    nationalityCode: "SE",
    shirtNumber: 14,
    kitPrimary: "#1A1A1A",
    kitSecondary: "#F2F2F2",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0647\u0627\u062C\u0645 \u0631\u0634\u064A\u0642 \u0648\u0637\u0648\u064A\u0644 \u0628\u0644\u0645\u0633\u0629 \u0641\u0646\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u0625\u0646\u0647\u0627\u0621 \u0628\u0627\u0631\u062F \u0623\u0645\u0627\u0645 \u0627\u0644\u062D\u0627\u0631\u0633."
  },
  {
    id: "marmoush",
    nameAr: "\u0639\u0645\u0631 \u0645\u0631\u0645\u0648\u0634",
    nameEn: "Omar Marmoush",
    wikiTitle: "Omar Marmoush",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u062C\u0646\u0627\u062D",
    tier: "star",
    rating: 86,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0622\u064A\u0646\u062A\u0631\u0627\u062E\u062A \u0641\u0631\u0627\u0646\u0643\u0641\u0648\u0631\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 7,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0645\u0635\u0631\u064A \u0645\u062A\u0641\u062C\u0631\u060C \u0623\u0628\u062F\u0639 \u0641\u064A \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627 \u0628\u0631\u0643\u0644\u0627\u062A \u062D\u0631\u0629 \u0648\u0623\u0647\u062F\u0627\u0641 \u062D\u0627\u0633\u0645\u0629."
  },
  {
    id: "marcus-thuram",
    nameAr: "\u0645\u0627\u0631\u0643\u0648\u0633 \u062A\u0648\u0631\u0627\u0645",
    nameEn: "Marcus Thuram",
    wikiTitle: "Marcus Thuram",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 84,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u0645\u0648\u0646\u0634\u0646\u063A\u0644\u0627\u062F\u0628\u0627\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 9,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0634\u0631\u064A\u0643 \u0644\u0627\u0648\u062A\u0627\u0631\u0648 \u0627\u0644\u0645\u062B\u0627\u0644\u064A \u0628\u0642\u0648\u0629 \u0627\u0646\u0637\u0644\u0627\u0642\u0627\u062A\u0647 \u0648\u0645\u0647\u0627\u0631\u062A\u0647 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0646\u0637\u0642\u0629."
  },
  {
    id: "watkins",
    nameAr: "\u0623\u0648\u0644\u064A \u0648\u0627\u062A\u0643\u064A\u0646\u0632",
    nameEn: "Ollie Watkins",
    wikiTitle: "Ollie Watkins",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 84,
    clubAr: "\u0623\u0633\u062A\u0648\u0646 \u0641\u064A\u0644\u0627",
    previousClubAr: "\u0628\u0631\u064A\u0646\u062A\u0641\u0648\u0631\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 11,
    kitPrimary: "#670E36",
    kitSecondary: "#95BFE5",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0623\u0633\u062A\u0648\u0646 \u0641\u064A\u0644\u0627 \u0648\u0645\u0633\u062C\u0644 \u0647\u062F\u0641 \u0625\u0646\u062C\u0644\u062A\u0631\u0627 \u0627\u0644\u0642\u0627\u062A\u0644 \u0641\u064A \u0646\u0635\u0641 \u0646\u0647\u0627\u0626\u064A \u0627\u0644\u064A\u0648\u0631\u0648."
  },
  {
    id: "luis-diaz",
    nameAr: "\u0644\u0648\u064A\u0633 \u062F\u064A\u0627\u0632",
    nameEn: "Luis D\xEDaz",
    wikiTitle: "Luis D\xEDaz (Colombian footballer)",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 85,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0628\u0648\u0631\u062A\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0648\u0644\u0648\u0645\u0628\u064A\u0627",
    nationalityCode: "CO",
    shirtNumber: 7,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0631\u0627\u0648\u063A\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0648\u0645\u062C\u0647\u0648\u062F \u0647\u062C\u0648\u0645\u064A \u0648\u062F\u0641\u0627\u0639\u064A \u0644\u0627 \u064A\u062A\u0648\u0642\u0641 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u0641."
  },
  {
    id: "gakpo",
    nameAr: "\u0643\u0648\u062F\u064A \u063A\u0627\u0643\u0628\u0648",
    nameEn: "Cody Gakpo",
    wikiTitle: "Cody Gakpo",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0645\u0647\u0627\u062C\u0645",
    tier: "alt",
    rating: 83,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0622\u064A\u0646\u062F\u0647\u0648\u0641\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 18,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0647\u0648\u0644\u0646\u062F\u0627 \u0641\u064A \u0627\u0644\u0628\u0637\u0648\u0644\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649 \u0628\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0645\u0642\u0648\u0633\u0629 \u0642\u0648\u064A\u0629."
  },
  {
    id: "barcola",
    nameAr: "\u0628\u0631\u0627\u062F\u0644\u064A \u0628\u0627\u0631\u0643\u0648\u0644\u0627",
    nameEn: "Bradley Barcola",
    wikiTitle: "Bradley Barcola",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0644\u064A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 29,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0627\u0646\u0641\u062C\u0627\u0631 \u062A\u0647\u062F\u064A\u0641\u064A \u0648\u0645\u0648\u0647\u0628\u0629 \u0648\u0627\u0639\u062F\u0629 \u062A\u0642\u0648\u062F \u0647\u062C\u0648\u0645 \u0628\u0627\u0631\u064A\u0633 \u0627\u0644\u062C\u062F\u064A\u062F."
  },
  {
    id: "sane",
    nameAr: "\u0644\u064A\u0631\u0648\u064A \u0633\u0627\u0646\u064A",
    nameEn: "Leroy San\xE9",
    wikiTitle: "Leroy San\xE9",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    previousClubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 10,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u0627\u062E\u062A\u0631\u0627\u0642 \u0642\u0637\u0631\u064A \u062E\u0637\u064A\u0631 \u0645\u0646 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u064A\u0645\u0646\u0649."
  },
  {
    id: "lookman",
    nameAr: "\u0623\u062F\u064A\u0645\u0648\u0644\u0627 \u0644\u0648\u0643\u0645\u0627\u0646",
    nameEn: "Ademola Lookman",
    wikiTitle: "Ademola Lookman",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D / \u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "alt",
    rating: 85,
    clubAr: "\u0623\u062A\u0627\u0644\u0627\u0646\u062A\u0627",
    previousClubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0646\u064A\u062C\u064A\u0631\u064A\u0627",
    nationalityCode: "NG",
    shirtNumber: 11,
    kitPrimary: "#1A479C",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0623\u0641\u0631\u064A\u0642\u064A 2024 \u0648\u0635\u0627\u062D\u0628 \u0647\u0627\u062A\u0631\u064A\u0643 \u0646\u0647\u0627\u0626\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A."
  },
  {
    id: "vlahovic",
    nameAr: "\u062F\u0648\u0634\u0627\u0646 \u0641\u0644\u0627\u0647\u0648\u0641\u064A\u062A\u0634",
    nameEn: "Du\u0161an Vlahovi\u0107",
    wikiTitle: "Du\u0161an Vlahovi\u0107",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 83,
    clubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633",
    previousClubAr: "\u0641\u064A\u0648\u0631\u0646\u062A\u064A\u0646\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0635\u0631\u0628\u064A\u0627",
    nationalityCode: "RS",
    shirtNumber: 9,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "stripes",
    summaryAr: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0642\u0648\u064A\u0629 \u0648\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u062D\u0631\u0629 \u062E\u0637\u064A\u0631\u0629."
  },
  {
    id: "havertz",
    nameAr: "\u0643\u0627\u064A \u0647\u0627\u0641\u064A\u0631\u062A\u0632",
    nameEn: "Kai Havertz",
    wikiTitle: "Kai Havertz",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    rating: 83,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 29,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0633\u062C\u0644 \u0647\u062F\u0641 \u0646\u0647\u0627\u0626\u064A \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 2021\u060C \u062A\u062D\u0631\u0643\u0627\u062A \u0630\u0643\u064A\u0629 \u0648\u0643\u0631\u0627\u062A \u0647\u0648\u0627\u0626\u064A\u0629."
  },
  {
    id: "rashford",
    nameAr: "\u0645\u0627\u0631\u0643\u0648\u0633 \u0631\u0627\u0634\u0641\u0648\u0631\u062F",
    nameEn: "Marcus Rashford",
    wikiTitle: "Marcus Rashford",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 82,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 10,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0627\u0646\u0637\u0644\u0627\u0642\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u0623\u064A\u0633\u0631 \u0648\u062E\u0628\u0631\u0629 \u0637\u0648\u064A\u0644\u0629 \u0641\u064A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649."
  },
  {
    id: "martinelli",
    nameAr: "\u063A\u0627\u0628\u0631\u064A\u064A\u0644 \u0645\u0627\u0631\u062A\u064A\u0646\u064A\u0644\u064A",
    nameEn: "Gabriel Martinelli",
    wikiTitle: "Gabriel Martinelli",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 83,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    previousClubAr: "\u0625\u064A\u062A\u0648\u0627\u0646\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 11,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0637\u0627\u0642\u0629 \u0645\u062A\u0641\u062C\u0631\u0629 \u0648\u0636\u063A\u0637 \u0645\u062A\u0648\u0627\u0635\u0644 \u0639\u0644\u0649 \u062F\u0641\u0627\u0639\u0627\u062A \u0627\u0644\u062E\u0635\u0648\u0645."
  },
  {
    id: "darwin-nunez",
    nameAr: "\u062F\u0627\u0631\u0648\u064A\u0646 \u0646\u0648\u0646\u064A\u0632",
    nameEn: "Darwin N\xFA\xF1ez",
    wikiTitle: "Darwin N\xFA\xF1ez",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 82,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    previousClubAr: "\u0628\u0646\u0641\u064A\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0648\u0631\u0648\u063A\u0648\u0627\u064A",
    nationalityCode: "UY",
    shirtNumber: 9,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0648\u0642\u0648\u0629 \u0628\u062F\u0646\u064A\u0629 \u062A\u0633\u0628\u0628 \u0625\u0632\u0639\u0627\u062C\u0627\u064B \u0645\u0633\u062A\u0645\u0631\u0627\u064B \u0644\u0642\u0644\u0648\u0628 \u0627\u0644\u062F\u0641\u0627\u0639."
  },
  {
    id: "guirassy",
    nameAr: "\u0633\u064A\u0631\u0647\u0648 \u063A\u064A\u0631\u0627\u0633\u064A",
    nameEn: "Serhou Guirassy",
    wikiTitle: "Serhou Guirassy",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 84,
    clubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    previousClubAr: "\u0634\u062A\u0648\u062A\u063A\u0627\u0631\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u063A\u064A\u0646\u064A\u0627",
    nationalityCode: "GN",
    shirtNumber: 9,
    kitPrimary: "#E8C52E",
    kitSecondary: "#181818",
    kitPattern: "solid",
    summaryAr: "\u0645\u0627\u0643\u064A\u0646\u0629 \u0623\u0647\u062F\u0627\u0641 \u0623\u0641\u0631\u064A\u0642\u064A\u0629 \u0645\u062A\u0623\u0644\u0642\u0629 \u0641\u064A \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "openda",
    nameAr: "\u0644\u0648\u064A\u0633 \u0623\u0648\u0628\u064A\u0646\u062F\u0627",
    nameEn: "Lo\xEFs Openda",
    wikiTitle: "Lo\xEFs Openda",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 83,
    clubAr: "\u0644\u0627\u064A\u0628\u0632\u064A\u063A",
    previousClubAr: "\u0644\u0627\u0646\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0644\u062C\u064A\u0643\u0627",
    nationalityCode: "BE",
    shirtNumber: 17,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#C81D25",
    kitPattern: "solid",
    summaryAr: "\u0645\u0647\u0627\u062C\u0645 \u0633\u0631\u064A\u0639 \u062C\u062F\u0627\u064B \u0648\u062E\u0628\u064A\u0631 \u0627\u0633\u062A\u063A\u0644\u0627\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0641\u064A \u0627\u0644\u0647\u062C\u0645\u0627\u062A \u0627\u0644\u0645\u0631\u062A\u062F\u0629."
  },
  {
    id: "doku",
    nameAr: "\u062C\u064A\u0631\u064A\u0645\u064A \u062F\u0648\u0643\u0648",
    nameEn: "J\xE9r\xE9my Doku",
    wikiTitle: "J\xE9r\xE9my Doku",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    rating: 82,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A",
    previousClubAr: "\u0631\u064A\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0644\u062C\u064A\u0643\u0627",
    nationalityCode: "BE",
    shirtNumber: 11,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0646 \u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u0631\u0627\u0648\u063A\u064A\u0646 \u0641\u064A \u0627\u0644\u0639\u0627\u0644\u0645 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u062C\u0647\u0627\u062A \u0627\u0644\u0641\u0631\u062F\u064A\u0629."
  },
  {
    id: "dybala",
    nameAr: "\u0628\u0627\u0648\u0644\u0648 \u062F\u064A\u0628\u0627\u0644\u0627",
    nameEn: "Paulo Dybala",
    wikiTitle: "Paulo Dybala",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "alt",
    rating: 84,
    clubAr: "\u0631\u0648\u0645\u0627",
    previousClubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 21,
    kitPrimary: "#8E1F2F",
    kitSecondary: "#E7B422",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0635\u0627\u062D\u0628 \u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0641\u0646\u064A\u0629 \u0641\u064A \u0627\u0644\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0648\u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629."
  },
  {
    id: "pulisic",
    nameAr: "\u0643\u0631\u064A\u0633\u062A\u064A\u0627\u0646 \u0628\u0648\u0644\u064A\u0633\u064A\u062A\u0634",
    nameEn: "Christian Pulisic",
    wikiTitle: "Christian Pulisic",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 84,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0645\u0631\u064A\u0643\u0627",
    nationalityCode: "US",
    shirtNumber: 11,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u064A\u0642\u0648\u0646\u0629 \u0623\u0645\u0631\u064A\u0643\u0627 \u0648\u0647\u062F\u0627\u0641 \u0645\u0645\u064A\u0632 \u0645\u0639 \u0645\u064A\u0644\u0627\u0646 \u0628\u0645\u0647\u0627\u0631\u0629 \u0648\u062D\u0631\u0643\u0629 \u0645\u0633\u062A\u0645\u0631\u0629."
  },
  {
    id: "kubot",
    nameAr: "\u062A\u0627\u0643\u064A\u0641\u0648\u0633\u0627 \u0643\u0648\u0628\u0648",
    nameEn: "Takefusa Kubo",
    wikiTitle: "Takefusa Kubo",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    rating: 82,
    clubAr: "\u0631\u064A\u0627\u0644 \u0633\u0648\u0633\u064A\u062F\u0627\u062F",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u0627\u064A\u0648\u0631\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u064A\u0627\u0628\u0627\u0646",
    nationalityCode: "JP",
    shirtNumber: 14,
    kitPrimary: "#1A4E8A",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u062C\u0646\u0627\u062D \u064A\u0627\u0628\u0627\u0646\u064A \u0645\u0647\u0627\u0631\u064A \u0648\u062E\u0641\u064A\u0641 \u0627\u0644\u062D\u0631\u0643\u0629 \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u062F\u0642\u064A\u0642\u0629."
  },
  {
    id: "kolo-muani",
    nameAr: "\u0631\u0627\u0646\u062F\u0627\u0644 \u0643\u0648\u0644\u0648 \u0645\u0648\u0627\u0646\u064A",
    nameEn: "Randal Kolo Muani",
    wikiTitle: "Randal Kolo Muani",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 82,
    clubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    previousClubAr: "\u0622\u064A\u0646\u062A\u0631\u0627\u062E\u062A \u0641\u0631\u0627\u0646\u0643\u0641\u0648\u0631\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 23,
    kitPrimary: "#132245",
    kitSecondary: "#C81E32",
    kitPattern: "sash",
    summaryAr: "\u0633\u0631\u0639\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062E\u0637\u0648\u0631\u0629 \u0641\u064A \u0627\u0644\u062A\u062D\u0648\u0644\u0627\u062A \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u062E\u0644\u0641 \u0627\u0644\u062E\u0637\u0648\u0637."
  },
  {
    id: "lacazette",
    nameAr: "\u0623\u0644\u0643\u0633\u0646\u062F\u0631 \u0644\u0627\u0643\u0627\u0632\u064A\u062A",
    nameEn: "Alexandre Lacazette",
    wikiTitle: "Alexandre Lacazette",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 82,
    clubAr: "\u0623\u0648\u0644\u0645\u0628\u064A\u0643 \u0644\u064A\u0648\u0646",
    previousClubAr: "\u0623\u0631\u0633\u0646\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#1E3C8C",
    kitPattern: "sash",
    summaryAr: "\u0642\u0627\u0626\u062F \u0644\u064A\u0648\u0646 \u0648\u0647\u062F\u0627\u0641 \u0630\u0648 \u062E\u0628\u0631\u0629 \u0643\u0628\u064A\u0631\u0629 \u0648\u0625\u0646\u0647\u0627\u0621 \u062F\u0642\u064A\u0642 \u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0646\u062F\u0648\u0642."
  },
  {
    id: "jonathan-david",
    nameAr: "\u062C\u0648\u0646\u0627\u062B\u0627\u0646 \u062F\u064A\u0641\u064A\u062F",
    nameEn: "Jonathan David",
    wikiTitle: "Jonathan David",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 83,
    clubAr: "\u0644\u064A\u0644",
    previousClubAr: "\u063A\u064A\u0646\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0643\u0646\u062F\u0627",
    nationalityCode: "CA",
    shirtNumber: 9,
    kitPrimary: "#C81D25",
    kitSecondary: "#1B2D52",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A \u0627\u0644\u062B\u0627\u0628\u062A \u0628\u0644\u0645\u0633\u0629 \u0633\u0631\u064A\u0639\u0629 \u0648\u062A\u0645\u0631\u0643\u0632 \u0630\u0643\u064A."
  },
  {
    id: "dovbyk",
    nameAr: "\u0623\u0631\u062A\u064A\u0645 \u062F\u0648\u0641\u0628\u064A\u0643",
    nameEn: "Artem Dovbyk",
    wikiTitle: "Artem Dovbyk",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 83,
    clubAr: "\u0631\u0648\u0645\u0627",
    previousClubAr: "\u062C\u064A\u0631\u0648\u0646\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0648\u0643\u0631\u0627\u0646\u064A\u0627",
    nationalityCode: "UA",
    shirtNumber: 11,
    kitPrimary: "#8E1F2F",
    kitSecondary: "#E7B422",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0627\u0644\u0644\u064A\u063A\u0627 2024 \u0628\u0642\u0648\u0629 \u062C\u0633\u062F\u064A\u0629 \u0648\u062D\u0633\u0645 \u0643\u0628\u064A\u0631 \u0641\u064A \u0627\u0644\u0631\u0623\u0633\u064A\u0627\u062A."
  },
  {
    id: "sorloth",
    nameAr: "\u0623\u0644\u0643\u0633\u0646\u062F\u0631 \u0633\u0648\u0631\u0644\u0648\u062B",
    nameEn: "Alexander S\xF8rloth",
    wikiTitle: "Alexander S\xF8rloth",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    rating: 83,
    clubAr: "\u0623\u062A\u0644\u062A\u064A\u0643\u0648 \u0645\u062F\u0631\u064A\u062F",
    previousClubAr: "\u0641\u064A\u0627\u0631\u064A\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0646\u0631\u0648\u064A\u062C",
    nationalityCode: "NO",
    shirtNumber: 9,
    kitPrimary: "#C62828",
    kitSecondary: "#F5F5F5",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0647\u0627\u062C\u0645 \u0642\u0648\u064A \u0648\u0641\u0639\u0627\u0644 \u0623\u0645\u0627\u0645 \u0627\u0644\u0645\u0631\u0645\u0649\u060C \u0646\u0627\u0641\u0633 \u0628\u0642\u0648\u0629 \u0639\u0644\u0649 \u0644\u0642\u0628 \u0627\u0644\u0647\u062F\u0627\u0641."
  }
];

// src/data/playersLegendsAndHard.ts
var LEGENDS_AND_HARD_PLAYERS = [
  // ================= WORLD RETIRED LEGENDS =================
  {
    id: "buffon",
    nameAr: "\u062C\u0627\u0646\u0644\u0648\u064A\u062C\u064A \u0628\u0648\u0641\u0648\u0646",
    nameEn: "Gianluigi Buffon",
    wikiTitle: "Gianluigi Buffon",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 92,
    clubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0627\u0631\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 1,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "stripes",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2006 \u0648\u0623\u0639\u0638\u0645 \u062D\u0627\u0631\u0633 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629."
  },
  {
    id: "casillas",
    nameAr: "\u0625\u064A\u0643\u0631 \u0643\u0627\u0633\u064A\u0627\u0633",
    nameEn: "Iker Casillas",
    wikiTitle: "Iker Casillas",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 92,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0648\u0631\u062A\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 1,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0642\u062F\u064A\u0633\u060C \u0628\u0637\u0644 \u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u064A\u0648\u0631\u0648 \u0645\u0631\u062A\u064A\u0646 \u06483 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "van-der-sar",
    nameAr: "\u0625\u062F\u0648\u064A\u0646 \u0641\u0627\u0646 \u062F\u064A\u0631 \u0633\u0627\u0631",
    nameEn: "Edwin van der Sar",
    wikiTitle: "Edwin van der Sar",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0641\u0648\u0644\u0647\u0627\u0645",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 1,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u062D\u0631\u0627\u0633\u0629 \u0623\u064A\u0627\u0643\u0633 \u0648\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F\u060C \u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0645\u0631\u062A\u064A\u0646."
  },
  {
    id: "dida",
    nameAr: "\u062F\u064A\u062F\u0627",
    nameEn: "Dida",
    wikiTitle: "Dida (footballer, born 1973)",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 86,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0643\u0648\u0631\u064A\u0646\u062B\u064A\u0627\u0646\u0632",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 1,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0645\u064A\u0644\u0627\u0646 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0645\u0631\u062A\u064A\u0646 \u0648\u0645\u0648\u0646\u062F\u064A\u0627\u0644 2002."
  },
  {
    id: "kahn",
    nameAr: "\u0623\u0648\u0644\u064A\u0641\u0631 \u0643\u0627\u0646",
    nameEn: "Oliver Kahn",
    wikiTitle: "Oliver Kahn",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0643\u0627\u0631\u0644\u0633\u0631\u0648\u0647",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 1,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0639\u0645\u0644\u0627\u0642 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A \u0648\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0645\u0648\u0646\u062F\u064A\u0627\u0644 2002 \u0648\u0628\u0637\u0644 \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "maldini",
    nameAr: "\u0628\u0627\u0648\u0644\u0648 \u0645\u0627\u0644\u062F\u064A\u0646\u064A",
    nameEn: "Paolo Maldini",
    wikiTitle: "Paolo Maldini",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 / \u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 94,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0646\u0627\u0634\u0626\u0648 \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 3,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0639\u0638\u0645 \u0645\u062F\u0627\u0641\u0639 \u0641\u064A \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u060C 5 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0628\u0642\u0645\u064A\u0635 \u0645\u064A\u0644\u0627\u0646."
  },
  {
    id: "puyol",
    nameAr: "\u0643\u0627\u0631\u0644\u064A\u0633 \u0628\u0648\u064A\u0648\u0644",
    nameEn: "Carles Puyol",
    wikiTitle: "Carles Puyol",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 91,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0644\u0627\u0645\u0627\u0633\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 5,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0644\u0628 \u0627\u0644\u0623\u0633\u062F \u0648\u0642\u0627\u0626\u062F \u0627\u0644\u062C\u064A\u0644 \u0627\u0644\u0630\u0647\u0628\u064A \u0644\u0628\u0631\u0634\u0644\u0648\u0646\u0629 \u0648\u0625\u0633\u0628\u0627\u0646\u064A\u0627."
  },
  {
    id: "roberto-carlos",
    nameAr: "\u0631\u0648\u0628\u0631\u062A\u0648 \u0643\u0627\u0631\u0644\u0648\u0633",
    nameEn: "Roberto Carlos",
    wikiTitle: "Roberto Carlos",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 92,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 3,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u062D\u0628 \u0623\u0642\u0648\u0649 \u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645 \u0648\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2002."
  },
  {
    id: "cafu",
    nameAr: "\u0643\u0627\u0641\u0648",
    nameEn: "Cafu",
    wikiTitle: "Cafu",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 91,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0631\u0648\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 2,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0630\u064A \u0644\u0639\u0628 3 \u0646\u0647\u0627\u0626\u064A\u0627\u062A \u0643\u0623\u0633 \u0639\u0627\u0644\u0645 \u0645\u062A\u062A\u0627\u0644\u064A\u0629\u060C \u0628\u0637\u0644 \u0627\u0644\u0645\u0648\u0646\u062F\u064A\u0627\u0644 \u0645\u0631\u062A\u064A\u0646."
  },
  {
    id: "nesta",
    nameAr: "\u0623\u0644\u064A\u0633\u0627\u0646\u062F\u0631\u0648 \u0646\u064A\u0633\u062A\u0627",
    nameEn: "Alessandro Nesta",
    wikiTitle: "Alessandro Nesta",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0644\u0627\u062A\u0633\u064A\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 13,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0646\u0627\u0642\u0629 \u062F\u0641\u0627\u0639\u064A\u0629 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629 \u0648\u062A\u062F\u062E\u0644\u0627\u062A \u0646\u0638\u064A\u0641\u0629\u060C \u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2006."
  },
  {
    id: "terry",
    nameAr: "\u062C\u0648\u0646 \u062A\u064A\u0631\u064A",
    nameEn: "John Terry",
    wikiTitle: "John Terry",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 89,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0646\u0648\u062A\u0646\u063A\u0647\u0627\u0645 \u0641\u0648\u0631\u0633\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 26,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u062A\u0634\u064A\u0644\u0633\u064A \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0648\u0635\u0627\u062D\u0628 5 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "lahm",
    nameAr: "\u0641\u064A\u0644\u064A\u0628 \u0644\u0627\u0645",
    nameEn: "Philipp Lahm",
    wikiTitle: "Philipp Lahm",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646 / \u0623\u064A\u0633\u0631",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0634\u062A\u0648\u062A\u063A\u0627\u0631\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 21,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0623\u0644\u0645\u0627\u0646\u064A\u0627 \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0645\u0648\u0646\u062F\u064A\u0627\u0644 2014 \u0648\u0623\u0630\u0643\u0649 \u0638\u0647\u064A\u0631 \u0641\u064A \u062C\u064A\u0644\u0647."
  },
  {
    id: "marcelo",
    nameAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u0648",
    nameEn: "Marcelo",
    wikiTitle: "Marcelo (footballer, born 1988)",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 90,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0641\u0644\u0648\u0645\u064A\u0646\u064A\u0646\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 12,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0623\u0645\u0647\u0631 \u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631 \u0641\u064A \u062A\u0627\u0631\u064A\u062E \u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F\u060C \u0645\u062A\u0648\u062C \u0628\u062E\u0645\u0633\u0629 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "zanetti",
    nameAr: "\u062E\u0627\u0641\u064A\u064A\u0631 \u0632\u0627\u0646\u064A\u062A\u064A",
    nameEn: "Javier Zanetti",
    wikiTitle: "Javier Zanetti",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 89,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0627\u0646\u0641\u064A\u0644\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 4,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0627\u0626\u062F \u062B\u0644\u0627\u062B\u064A\u0629 \u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 2010 \u0648\u0631\u0645\u0632 \u0627\u0644\u0648\u0641\u0627\u0621 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A."
  },
  {
    id: "zidane",
    nameAr: "\u0632\u064A\u0646 \u0627\u0644\u062F\u064A\u0646 \u0632\u064A\u062F\u0627\u0646",
    nameEn: "Zinedine Zidane",
    wikiTitle: "Zinedine Zidane",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 95,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 5,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0633\u0627\u062D\u0631 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u060C \u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0627\u0644\u064A\u0648\u0631\u0648 \u0648\u0635\u0627\u062D\u0628 \u0647\u062F\u0641 \u0646\u0647\u0627\u0626\u064A \u063A\u0644\u0627\u0633\u0643\u0648 \u0627\u0644\u062E\u0627\u0644\u062F."
  },
  {
    id: "xavi",
    nameAr: "\u062A\u0634\u0627\u0641\u064A \u0647\u064A\u0631\u0646\u0627\u0646\u062F\u064A\u0632",
    nameEn: "Xavi",
    wikiTitle: "Xavi",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 93,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0644\u0627\u0645\u0627\u0633\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 6,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0627\u064A\u0633\u062A\u0631\u0648 \u0627\u0644\u062A\u064A\u0643\u064A \u062A\u0627\u0643\u0627 \u0648\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u064A\u0648\u0631\u0648 \u0645\u0631\u062A\u064A\u0646 \u06484 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "iniesta",
    nameAr: "\u0623\u0646\u062F\u0631\u064A\u0633 \u0625\u0646\u064A\u064A\u0633\u062A\u0627",
    nameEn: "Andr\xE9s Iniesta",
    wikiTitle: "Andr\xE9s Iniesta",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A / \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 93,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0644\u0627\u0645\u0627\u0633\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 8,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0631\u0633\u0627\u0645\u060C \u0635\u0627\u062D\u0628 \u0647\u062F\u0641 \u0641\u0648\u0632 \u0625\u0633\u0628\u0627\u0646\u064A\u0627 \u0628\u0645\u0648\u0646\u062F\u064A\u0627\u0644 2010 \u0648\u0623\u064A\u0642\u0648\u0646\u0629 \u0628\u0631\u0634\u0644\u0648\u0646\u0629."
  },
  {
    id: "pirlo",
    nameAr: "\u0623\u0646\u062F\u0631\u064A\u0627 \u0628\u064A\u0631\u0644\u0648",
    nameEn: "Andrea Pirlo",
    wikiTitle: "Andrea Pirlo",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 92,
    clubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 21,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0646\u064A\u0642 \u062E\u0637 \u0627\u0644\u0648\u0633\u0637\u060C \u0645\u0644\u0643 \u0627\u0644\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062D\u0631\u0629 \u0648\u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u0637\u0648\u064A\u0644\u0629 \u0627\u0644\u062F\u0642\u064A\u0642\u0629."
  },
  {
    id: "kroos",
    nameAr: "\u062A\u0648\u0646\u064A \u0643\u0631\u0648\u0633",
    nameEn: "Toni Kroos",
    wikiTitle: "Toni Kroos",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 91,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 8,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 6 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0648\u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0628\u062F\u0642\u0629 \u062A\u0645\u0631\u064A\u0631 \u0623\u0633\u0637\u0648\u0631\u064A\u0629."
  },
  {
    id: "gerrard",
    nameAr: "\u0633\u062A\u064A\u0641\u0646 \u062C\u064A\u0631\u0627\u0631\u062F",
    nameEn: "Steven Gerrard",
    wikiTitle: "Steven Gerrard",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 8,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0645\u0644\u062D\u0645\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644 2005 \u0648\u0623\u062D\u062F \u0623\u0639\u0638\u0645 \u0631\u0645\u0648\u0632 \u0644\u064A\u0641\u0631\u0628\u0648\u0644."
  },
  {
    id: "lampard",
    nameAr: "\u0641\u0631\u0627\u0646\u0643 \u0644\u0627\u0645\u0628\u0627\u0631\u062F",
    nameEn: "Frank Lampard",
    wikiTitle: "Frank Lampard",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A / \u0647\u062C\u0648\u0645\u064A",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0648\u0633\u062A \u0647\u0627\u0645 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 8,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u062A\u0634\u064A\u0644\u0633\u064A \u0631\u063A\u0645 \u0644\u0639\u0628\u0647 \u0641\u064A \u0645\u0631\u0643\u0632 \u062E\u0637 \u0627\u0644\u0648\u0633\u0637."
  },
  {
    id: "kaka",
    nameAr: "\u0643\u0627\u0643\u0627",
    nameEn: "Kak\xE1",
    wikiTitle: "Kak\xE1",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 92,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0633\u0627\u0648 \u0628\u0627\u0648\u0644\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 22,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0641\u0627\u0626\u0632 \u0628\u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629 2007 \u0648\u0642\u0627\u0626\u062F \u062A\u062A\u0648\u064A\u062C \u0645\u064A\u0644\u0627\u0646 \u0628\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "ozil",
    nameAr: "\u0645\u0633\u0639\u0648\u062F \u0623\u0648\u0632\u064A\u0644",
    nameEn: "Mesut \xD6zil",
    wikiTitle: "Mesut \xD6zil",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 89,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 10,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2014 \u0648\u0623\u062D\u062F \u0623\u0628\u0631\u0639 \u0635\u0646\u0627\u0639 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0628\u0631\u0624\u064A\u0629 \u0627\u0633\u062A\u062B\u0646\u0627\u0626\u064A\u0629."
  },
  {
    id: "yaya-toure",
    nameAr: "\u064A\u0627\u064A\u0627 \u062A\u0648\u0631\u064A\u0647",
    nameEn: "Yaya Tour\xE9",
    wikiTitle: "Yaya Tour\xE9",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 89,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u0633\u064A\u062A\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0627\u062D\u0644 \u0627\u0644\u0639\u0627\u062C",
    nationalityCode: "CI",
    shirtNumber: 42,
    kitPrimary: "#6CABDD",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0623\u0641\u0631\u064A\u0642\u064A 4 \u0645\u0631\u0627\u062A \u0645\u062A\u062A\u0627\u0644\u064A\u0629 \u0648\u0642\u0648\u0629 \u0643\u0627\u0633\u062D\u0629 \u0641\u064A \u0648\u0633\u0637 \u0627\u0644\u0633\u064A\u062A\u064A."
  },
  {
    id: "xabi-alonso",
    nameAr: "\u062A\u0634\u0627\u0628\u064A \u0623\u0644\u0648\u0646\u0633\u0648",
    nameEn: "Xabi Alonso",
    wikiTitle: "Xabi Alonso",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    difficulty: "medium",
    retired: true,
    rating: 89,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0644\u064A\u0641\u0631\u0628\u0648\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 14,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0645\u0647\u0646\u062F\u0633 \u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u0637\u0648\u064A\u0644\u0629 \u0648\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0623\u0648\u0631\u0648\u0628\u0627 \u0645\u0639 \u0625\u0633\u0628\u0627\u0646\u064A\u0627."
  },
  {
    id: "vieira",
    nameAr: "\u0628\u0627\u062A\u0631\u064A\u0643 \u0641\u064A\u064A\u0631\u0627",
    nameEn: "Patrick Vieira",
    wikiTitle: "Patrick Vieira",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 89,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 4,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0623\u0631\u0633\u0646\u0627\u0644 \u0627\u0644\u0630\u0647\u0628\u064A \u0641\u064A \u0645\u0648\u0633\u0645 \u0627\u0644\u0644\u0627\u0647\u0632\u064A\u0645\u0629 \u0648\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0645\u0639 \u0641\u0631\u0646\u0633\u0627."
  },
  {
    id: "ronaldinho",
    nameAr: "\u0631\u0648\u0646\u0627\u0644\u062F\u064A\u0646\u064A\u0648",
    nameEn: "Ronaldinho",
    wikiTitle: "Ronaldinho",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631 / \u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 95,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 10,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0643\u062B\u0631 \u0644\u0627\u0639\u0628 \u0623\u0645\u062A\u0639 \u062C\u0645\u0627\u0647\u064A\u0631 \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645\u060C \u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0627\u0644\u0643\u0631\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629."
  },
  {
    id: "ronaldo-r9",
    nameAr: "\u0631\u0648\u0646\u0627\u0644\u062F\u0648 \u0646\u0627\u0632\u0627\u0631\u064A\u0648",
    nameEn: "Ronaldo (Brazilian footballer)",
    wikiTitle: "Ronaldo (Brazilian footballer)",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 95,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 9,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0638\u0627\u0647\u0631\u0629\u060C \u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0645\u0631\u062A\u064A\u0646 \u0648\u0623\u062D\u062F \u0623\u062E\u0637\u0631 \u0627\u0644\u0645\u0647\u0627\u062C\u0645\u064A\u0646 \u0641\u064A \u0627\u0644\u062A\u0627\u0631\u064A\u062E."
  },
  {
    id: "henry",
    nameAr: "\u062A\u064A\u064A\u0631\u064A \u0647\u0646\u0631\u064A",
    nameEn: "Thierry Henry",
    wikiTitle: "Thierry Henry",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629 / \u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 93,
    clubAr: "\u0623\u0631\u0633\u0646\u0627\u0644 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 14,
    kitPrimary: "#CE1B28",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0623\u0631\u0633\u0646\u0627\u0644 \u0648\u0628\u0637\u0644 \u0645\u0648\u0633\u0645 \u0627\u0644\u0644\u0627\u0647\u0632\u064A\u0645\u0629 \u0648\u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645."
  },
  {
    id: "ibrahimovic",
    nameAr: "\u0632\u0644\u0627\u062A\u0627\u0646 \u0625\u0628\u0631\u0627\u0647\u064A\u0645\u0648\u0641\u064A\u062A\u0634",
    nameEn: "Zlatan Ibrahimovi\u0107",
    wikiTitle: "Zlatan Ibrahimovi\u0107",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 90,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0627\u0631\u064A\u0633 \u0633\u0627\u0646 \u062C\u064A\u0631\u0645\u0627\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0633\u0648\u064A\u062F",
    nationalityCode: "SE",
    shirtNumber: 11,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0647\u062F\u0627\u0641 \u0623\u0643\u0631\u0648\u0628\u0627\u062A\u064A\u0629 \u062E\u0627\u0644\u062F\u0629 \u0648\u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0641\u064A \u0625\u064A\u0637\u0627\u0644\u064A\u0627 \u0648\u0625\u0633\u0628\u0627\u0646\u064A\u0627 \u0648\u0641\u0631\u0646\u0633\u0627."
  },
  {
    id: "drogba",
    nameAr: "\u062F\u064A\u062F\u064A\u064A\u0647 \u062F\u0631\u0648\u063A\u0628\u0627",
    nameEn: "Didier Drogba",
    wikiTitle: "Didier Drogba",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0633\u0627\u062D\u0644 \u0627\u0644\u0639\u0627\u062C",
    nationalityCode: "CI",
    shirtNumber: 11,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0644\u0643 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0627\u062A\u060C \u0642\u0627\u062F \u062A\u0634\u064A\u0644\u0633\u064A \u0644\u0623\u0648\u0644 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0641\u064A \u062A\u0627\u0631\u064A\u062E\u0647 2012."
  },
  {
    id: "etoo",
    nameAr: "\u0635\u0627\u0645\u0648\u064A\u0644 \u0625\u064A\u062A\u0648",
    nameEn: "Samuel Eto'o",
    wikiTitle: "Samuel Eto'o",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0628\u0631\u0634\u0644\u0648\u0646\u0629 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u0627\u064A\u0648\u0631\u0643\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0648\u0646",
    nationalityCode: "CM",
    shirtNumber: 9,
    kitPrimary: "#163B74",
    kitSecondary: "#A50044",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0642\u0642 \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0641\u064A \u0645\u0648\u0633\u0645\u064A\u0646 \u0645\u062A\u062A\u0627\u0644\u064A\u064A\u0646 \u0645\u0639 \u0628\u0631\u0634\u0644\u0648\u0646\u0629 \u0648\u0627\u0644\u0625\u0646\u062A\u0631."
  },
  {
    id: "rooney",
    nameAr: "\u0648\u0627\u064A\u0646 \u0631\u0648\u0646\u064A",
    nameEn: "Wayne Rooney",
    wikiTitle: "Wayne Rooney",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629 / \u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 90,
    clubAr: "\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0625\u064A\u0641\u0631\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 10,
    kitPrimary: "#C4161C",
    kitSecondary: "#111111",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u0645\u0627\u0646\u0634\u0633\u062A\u0631 \u064A\u0648\u0646\u0627\u064A\u062A\u062F \u0628\u0631\u0648\u062D \u0642\u062A\u0627\u0644\u064A\u0629 \u0648\u0645\u0642\u0635\u064A\u0629 \u062E\u0627\u0644\u062F\u0629."
  },
  {
    id: "bale",
    nameAr: "\u063A\u0627\u0631\u064A\u062B \u0628\u064A\u0644",
    nameEn: "Gareth Bale",
    wikiTitle: "Gareth Bale",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 90,
    clubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u062A\u0648\u062A\u0646\u0647\u0627\u0645",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0648\u064A\u0644\u0632",
    nationalityCode: "GB",
    shirtNumber: 11,
    kitPrimary: "#F1F2EE",
    kitSecondary: "#C9A24B",
    kitPattern: "solid",
    summaryAr: "5 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0648\u0645\u0642\u0635\u064A\u0629 \u0646\u0647\u0627\u0626\u064A \u0643\u064A\u064A\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0636\u062F \u0644\u064A\u0641\u0631\u0628\u0648\u0644."
  },
  {
    id: "hazard",
    nameAr: "\u0625\u064A\u062F\u064A\u0646 \u0647\u0627\u0632\u0627\u0631\u062F",
    nameEn: "Eden Hazard",
    wikiTitle: "Eden Hazard",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 89,
    clubAr: "\u062A\u0634\u064A\u0644\u0633\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0644\u064A\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0644\u062C\u064A\u0643\u0627",
    nationalityCode: "BE",
    shirtNumber: 10,
    kitPrimary: "#034694",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0645\u0647\u0631 \u062C\u0646\u0627\u062D \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u062E\u0644\u0627\u0644 \u0639\u0635\u0631\u0647 \u0648\u0623\u064A\u0642\u0648\u0646\u0629 \u062A\u0634\u064A\u0644\u0633\u064A."
  },
  {
    id: "robben",
    nameAr: "\u0622\u0631\u064A\u064A\u0646 \u0631\u0648\u0628\u0646",
    nameEn: "Arjen Robben",
    wikiTitle: "Arjen Robben",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 90,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0631\u064A\u0627\u0644 \u0645\u062F\u0631\u064A\u062F",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0647\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "NL",
    shirtNumber: 10,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0645\u0644\u0643 \u0627\u0644\u0627\u062E\u062A\u0631\u0627\u0642 \u0645\u0646 \u0627\u0644\u064A\u0645\u064A\u0646 \u0648\u0627\u0644\u062A\u0633\u062F\u064A\u062F \u0627\u0644\u0645\u0642\u0648\u0633 \u0628\u0627\u0644\u0642\u062F\u0645 \u0627\u0644\u064A\u0633\u0631\u0649."
  },
  {
    id: "ribery",
    nameAr: "\u0641\u0631\u0627\u0646\u0643 \u0631\u064A\u0628\u064A\u0631\u064A",
    nameEn: "Franck Rib\xE9ry",
    wikiTitle: "Franck Rib\xE9ry",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    difficulty: "medium",
    retired: true,
    rating: 89,
    clubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0645\u0627\u0631\u0633\u064A\u0644\u064A\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 7,
    kitPrimary: "#B71C1C",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0623\u0648\u0631\u0648\u0628\u0627 2013 \u0648\u0634\u0631\u064A\u0643 \u0631\u0648\u0628\u0646 \u0641\u064A \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0628\u0627\u064A\u0631\u0646."
  },
  {
    id: "totti",
    nameAr: "\u0641\u0631\u0627\u0646\u0634\u064A\u0633\u0643\u0648 \u062A\u0648\u062A\u064A",
    nameEn: "Francesco Totti",
    wikiTitle: "Francesco Totti",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D / \u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 91,
    clubAr: "\u0631\u0648\u0645\u0627 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0631\u0648\u0645\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 10,
    kitPrimary: "#8E1F2F",
    kitSecondary: "#E7B422",
    kitPattern: "solid",
    summaryAr: "\u0645\u0644\u0643 \u0631\u0648\u0645\u0627 \u0627\u0644\u0623\u0628\u062F\u064A\u060C \u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2006 \u0648\u0627\u0644\u062D\u0630\u0627\u0621 \u0627\u0644\u0630\u0647\u0628\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A."
  },
  {
    id: "del-piero",
    nameAr: "\u0623\u0644\u064A\u0633\u0627\u0646\u062F\u0631\u0648 \u062F\u064A\u0644 \u0628\u064A\u064A\u0631\u0648",
    nameEn: "Alessandro Del Piero",
    wikiTitle: "Alessandro Del Piero",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 90,
    clubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0628\u0627\u062F\u0648\u0641\u0627",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 10,
    kitPrimary: "#F2F2F2",
    kitSecondary: "#161616",
    kitPattern: "stripes",
    summaryAr: "\u0627\u0644\u0647\u062F\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0644\u064A\u0648\u0641\u0646\u062A\u0648\u0633 \u0648\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 2006 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  // ================= ARAB & JORDANIAN RETIRED LEGENDS =================
  {
    id: "el-hadary",
    nameAr: "\u0639\u0635\u0627\u0645 \u0627\u0644\u062D\u0636\u0631\u064A",
    nameEn: "Essam El Hadary",
    wikiTitle: "Essam El Hadary",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 86,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u062F\u0645\u064A\u0627\u0637",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 1,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0633\u062F \u0627\u0644\u0639\u0627\u0644\u064A\u060C 4 \u0623\u0644\u0642\u0627\u0628 \u0623\u0645\u0645 \u0623\u0641\u0631\u064A\u0642\u064A\u0627 \u0648\u0623\u0643\u0628\u0631 \u0644\u0627\u0639\u0628 \u064A\u0634\u0627\u0631\u0643 \u0641\u064A \u0627\u0644\u0645\u0648\u0646\u062F\u064A\u0627\u0644."
  },
  {
    id: "wael-gomaa",
    nameAr: "\u0648\u0627\u0626\u0644 \u062C\u0645\u0639\u0629",
    nameEn: "Wael Gomaa",
    wikiTitle: "Wael Gomaa",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    difficulty: "medium",
    retired: true,
    rating: 83,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u063A\u0632\u0644 \u0627\u0644\u0645\u062D\u0644\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 26,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0635\u062E\u0631\u0629 \u062F\u0641\u0627\u0639 \u0645\u0635\u0631 \u0648\u0627\u0644\u0623\u0647\u0644\u064A\u060C 6 \u0623\u0644\u0642\u0627\u0628 \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0623\u0641\u0631\u064A\u0642\u064A\u0627."
  },
  {
    id: "hatem-aqel",
    nameAr: "\u062D\u0627\u062A\u0645 \u0639\u0642\u0644",
    nameEn: "Hatem Aqel",
    wikiTitle: "Hatem Aqel",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 79,
    clubAr: "\u0627\u0644\u0641\u064A\u0635\u0644\u064A \u0627\u0644\u0623\u0631\u062F\u0646\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0627\u0644\u0631\u0627\u0626\u062F \u0627\u0644\u0633\u0639\u0648\u062F\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "jordan",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062F\u0646",
    nationalityCode: "JO",
    shirtNumber: 17,
    kitPrimary: "#1A5BAA",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u062F\u0641\u0627\u0639 \u0627\u0644\u0646\u0634\u0627\u0645\u0649 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0648\u0623\u062D\u062F \u0623\u0628\u0631\u0632 \u0645\u062F\u0627\u0641\u0639\u064A \u0627\u0644\u0641\u064A\u0635\u0644\u064A."
  },
  {
    id: "aboutrika",
    nameAr: "\u0645\u062D\u0645\u062F \u0623\u0628\u0648 \u062A\u0631\u064A\u0643\u0629",
    nameEn: "Mohamed Aboutrika",
    wikiTitle: "Mohamed Aboutrika",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 87,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0627\u0644\u062A\u0631\u0633\u0627\u0646\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 22,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0645\u064A\u0631 \u0627\u0644\u0642\u0644\u0648\u0628 \u0648\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u0623\u0647\u0644\u064A \u0648\u0645\u0646\u062A\u062E\u0628 \u0645\u0635\u0631 \u0641\u064A \u0627\u0644\u062C\u064A\u0644 \u0627\u0644\u0630\u0647\u0628\u064A."
  },
  {
    id: "ahmed-hassan",
    nameAr: "\u0623\u062D\u0645\u062F \u062D\u0633\u0646",
    nameEn: "Ahmed Hassan",
    wikiTitle: "Ahmed Hassan",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    difficulty: "medium",
    retired: true,
    rating: 83,
    clubAr: "\u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0623\u0646\u062F\u0631\u0644\u062E\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0645\u0635\u0631",
    nationalityCode: "EG",
    shirtNumber: 17,
    kitPrimary: "#B81D24",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0635\u0642\u0631\u060C \u0639\u0645\u064A\u062F \u0644\u0627\u0639\u0628\u064A \u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u0633\u0627\u0628\u0642 \u0648\u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0623\u0631\u0628\u0639\u0629 \u0623\u0644\u0642\u0627\u0628 \u0623\u0645\u0645 \u0623\u0641\u0631\u064A\u0642\u064A\u0627."
  },
  {
    id: "mohammed-noor",
    nameAr: "\u0645\u062D\u0645\u062F \u0646\u0648\u0631",
    nameEn: "Mohammed Noor",
    wikiTitle: "Mohammed Noor",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 84,
    clubAr: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0627\u0644\u0646\u0635\u0631",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 18,
    kitPrimary: "#E8C52E",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0648\u0642\u0627\u0626\u062F\u0647 \u0641\u064A \u062A\u062A\u0648\u064A\u062C\u064A \u062F\u0648\u0631\u064A \u0623\u0628\u0637\u0627\u0644 \u0622\u0633\u064A\u0627 2004 \u06482005."
  },
  {
    id: "majed-abdullah",
    nameAr: "\u0645\u0627\u062C\u062F \u0639\u0628\u062F\u0627\u0644\u0644\u0647",
    nameEn: "Majed Abdullah",
    wikiTitle: "Majed Abdullah",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 87,
    clubAr: "\u0627\u0644\u0646\u0635\u0631 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0646\u0627\u0634\u0626\u0648 \u0627\u0644\u0646\u0635\u0631",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 9,
    kitPrimary: "#F2C924",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u0646\u0635\u0631 \u0648\u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0633\u0639\u0648\u062F\u064A \u0648\u0623\u062D\u062F \u0623\u0639\u0638\u0645 \u0627\u0644\u0647\u062F\u0627\u0641\u064A\u0646 \u0627\u0644\u0639\u0631\u0628."
  },
  {
    id: "sami-al-jaber",
    nameAr: "\u0633\u0627\u0645\u064A \u0627\u0644\u062C\u0627\u0628\u0631",
    nameEn: "Sami Al-Jaber",
    wikiTitle: "Sami Al-Jaber",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "medium",
    retired: true,
    rating: 84,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0648\u0648\u0644\u0641\u0631\u0647\u0627\u0645\u0628\u062A\u0648\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 9,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0630\u0626\u0628\u060C \u0634\u0627\u0631\u0643 \u0641\u064A 4 \u0646\u0633\u062E \u0645\u0646 \u0643\u0623\u0633 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0647\u0644\u0627\u0644."
  },
  {
    id: "yasser-al-qahtani",
    nameAr: "\u064A\u0627\u0633\u0631 \u0627\u0644\u0642\u062D\u0637\u0627\u0646\u064A",
    nameEn: "Yasser Al-Qahtani",
    wikiTitle: "Yasser Al-Qahtani",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 84,
    clubAr: "\u0627\u0644\u0647\u0644\u0627\u0644 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0627\u0644\u0642\u0627\u062F\u0633\u064A\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "saudi",
    nationalityAr: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
    nationalityCode: "SA",
    shirtNumber: 20,
    kitPrimary: "#0E4C92",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0642\u0646\u0627\u0635\u060C \u0623\u0641\u0636\u0644 \u0644\u0627\u0639\u0628 \u0641\u064A \u0622\u0633\u064A\u0627 2007 \u0648\u0646\u062C\u0645 \u0627\u0644\u0647\u0644\u0627\u0644 \u0648\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629."
  },
  {
    id: "younis-mahmoud",
    nameAr: "\u064A\u0648\u0646\u0633 \u0645\u062D\u0645\u0648\u062F",
    nameEn: "Younis Mahmoud",
    wikiTitle: "Younis Mahmoud",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "star",
    difficulty: "easy",
    retired: true,
    rating: 84,
    clubAr: "\u0627\u0644\u063A\u0631\u0627\u0641\u0629 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0627\u0644\u062E\u0648\u0631",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u0639\u0631\u0627\u0642",
    nationalityCode: "IQ",
    shirtNumber: 10,
    kitPrimary: "#0E7A43",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0627\u0644\u0633\u0641\u0627\u062D\u060C \u0642\u0627\u0626\u062F \u0627\u0644\u0639\u0631\u0627\u0642 \u0648\u0635\u0627\u062D\u0628 \u0647\u062F\u0641 \u062A\u062A\u0648\u064A\u062C \u0643\u0623\u0633 \u0622\u0633\u064A\u0627 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A 2007."
  },
  {
    id: "rabah-madjer",
    nameAr: "\u0631\u0627\u0628\u062D \u0645\u0627\u062C\u0631",
    nameEn: "Rabah Madjer",
    wikiTitle: "Rabah Madjer",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u062C\u0646\u0627\u062D",
    tier: "alt",
    difficulty: "hard",
    retired: true,
    rating: 86,
    clubAr: "\u0628\u0648\u0631\u062A\u0648 (\u0645\u0639\u062A\u0632\u0644)",
    previousClubAr: "\u0631\u0627\u0633\u064A\u0646\u063A \u0628\u0627\u0631\u064A\u0633",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0639\u0631\u0628\u064A",
    leagueGroup: "arab",
    nationalityAr: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631",
    nationalityCode: "DZ",
    shirtNumber: 8,
    kitPrimary: "#006233",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0627\u0644\u062C\u0632\u0627\u0626\u0631 \u0648\u0635\u0627\u062D\u0628 \u0647\u062F\u0641 \u0627\u0644\u0643\u0639\u0628 \u0627\u0644\u0634\u0647\u064A\u0631 \u0641\u064A \u0646\u0647\u0627\u0626\u064A \u0623\u0628\u0637\u0627\u0644 \u0623\u0648\u0631\u0648\u0628\u0627 1987."
  },
  // ================= HARD DEEP-CUT ACTIVE PLAYERS =================
  {
    id: "iago-aspas",
    nameAr: "\u064A\u0627\u063A\u0648 \u0623\u0633\u0628\u0627\u0633",
    nameEn: "Iago Aspas",
    wikiTitle: "Iago Aspas",
    position: "FWD",
    subPosition: "\u0645\u0647\u0627\u062C\u0645 / \u0645\u0647\u0627\u062C\u0645 \u062B\u0627\u0646\u064D",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0633\u064A\u0644\u062A\u0627 \u0641\u064A\u063A\u0648",
    previousClubAr: "\u0625\u0634\u0628\u064A\u0644\u064A\u0629",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 10,
    kitPrimary: "#8AC3E8",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0623\u0633\u0637\u0648\u0631\u0629 \u0633\u064A\u0644\u062A\u0627 \u0641\u064A\u063A\u0648 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A \u0648\u0635\u0627\u062D\u0628 4 \u062C\u0648\u0627\u0626\u0632 \u0632\u0627\u0631\u0627 \u0644\u0647\u062F\u0627\u0641\u064A \u0625\u0633\u0628\u0627\u0646\u064A\u0627."
  },
  {
    id: "gerard-moreno",
    nameAr: "\u062C\u064A\u0631\u0627\u0631\u062F \u0645\u0648\u0631\u064A\u0646\u0648",
    nameEn: "Gerard Moreno",
    wikiTitle: "Gerard Moreno",
    position: "FWD",
    subPosition: "\u0631\u0623\u0633 \u062D\u0631\u0628\u0629",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0641\u064A\u0627\u0631\u064A\u0627\u0644",
    previousClubAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0648\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 7,
    kitPrimary: "#F2DC3B",
    kitSecondary: "#15316F",
    kitPattern: "solid",
    summaryAr: "\u0647\u062F\u0627\u0641 \u0641\u064A\u0627\u0631\u064A\u0627\u0644 \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u060C \u0623\u0628\u062F\u0639 \u0641\u064A \u062A\u062A\u0648\u064A\u062C \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A 2021."
  },
  {
    id: "berardi",
    nameAr: "\u062F\u0648\u0645\u064A\u0646\u064A\u0643\u0648 \u0628\u064A\u0631\u0627\u0631\u062F\u064A",
    nameEn: "Domenico Berardi",
    wikiTitle: "Domenico Berardi",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    difficulty: "hard",
    rating: 81,
    clubAr: "\u0633\u0627\u0633\u0648\u0644\u0648",
    previousClubAr: "\u064A\u0648\u0641\u0646\u062A\u0648\u0633 (\u0645\u0644\u0643\u064A\u0629 \u0645\u0634\u062A\u0631\u0643\u0629)",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 10,
    kitPrimary: "#0E7A43",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0623\u062D\u062F \u0623\u0628\u0631\u0632 \u0623\u062C\u0646\u062D\u0629 \u0625\u064A\u0637\u0627\u0644\u064A\u0627 \u0648\u0628\u0637\u0644 \u064A\u0648\u0631\u0648 2020 \u0628\u0642\u062F\u0645 \u064A\u0633\u0631\u0649 \u062F\u0642\u064A\u0642\u0629."
  },
  {
    id: "bowen",
    nameAr: "\u062C\u0627\u0631\u0648\u062F \u0628\u0648\u064A\u0646",
    nameEn: "Jarrod Bowen",
    wikiTitle: "Jarrod Bowen",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646",
    tier: "alt",
    difficulty: "hard",
    rating: 83,
    clubAr: "\u0648\u0633\u062A \u0647\u0627\u0645 \u064A\u0648\u0646\u0627\u064A\u062A\u062F",
    previousClubAr: "\u0647\u0627\u0644 \u0633\u064A\u062A\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 20,
    kitPrimary: "#7A263A",
    kitSecondary: "#1BB1E7",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0648\u0633\u062A \u0647\u0627\u0645 \u0648\u0645\u0633\u062C\u0644 \u0647\u062F\u0641 \u0627\u0644\u0641\u0648\u0632 \u0628\u0646\u0647\u0627\u0626\u064A \u062F\u0648\u0631\u064A \u0627\u0644\u0645\u0624\u062A\u0645\u0631 \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A 2023."
  },
  {
    id: "mitoma",
    nameAr: "\u0643\u0627\u0648\u0631\u0648 \u0645\u064A\u062A\u0648\u0645\u0627",
    nameEn: "Kaoru Mitoma",
    wikiTitle: "Kaoru Mitoma",
    position: "FWD",
    subPosition: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0628\u0631\u0627\u064A\u062A\u0648\u0646",
    previousClubAr: "\u064A\u0648\u0646\u064A\u0648\u0646 \u0633\u0627\u0646 \u062C\u064A\u0644\u0648\u0627\u0632",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u064A\u0627\u0628\u0627\u0646",
    nationalityCode: "JP",
    shirtNumber: 22,
    kitPrimary: "#0057B8",
    kitSecondary: "#FFFFFF",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0631\u0627\u0648\u063A \u064A\u0627\u0628\u0627\u0646\u064A \u0645\u062A\u0645\u064A\u0632 \u0639\u0644\u0649 \u0627\u0644\u062C\u0646\u0627\u062D \u0627\u0644\u0623\u064A\u0633\u0631 \u0641\u064A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A."
  },
  {
    id: "brandt",
    nameAr: "\u064A\u0648\u0644\u064A\u0627\u0646 \u0628\u0631\u0627\u0646\u062F\u062A",
    nameEn: "Julian Brandt",
    wikiTitle: "Julian Brandt",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    difficulty: "hard",
    rating: 83,
    clubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    previousClubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 10,
    kitPrimary: "#E8C52E",
    kitSecondary: "#181818",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F \u0628\u0631\u0624\u064A\u0629 \u062F\u0642\u064A\u0642\u0629 \u0648\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0630\u0643\u064A\u0629 \u0641\u064A \u0627\u0644\u0639\u0645\u0642."
  },
  {
    id: "sabitzer",
    nameAr: "\u0645\u0627\u0631\u0633\u064A\u0644 \u0633\u0627\u0628\u064A\u062A\u0632\u0631",
    nameEn: "Marcel Sabitzer",
    wikiTitle: "Marcel Sabitzer",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0628\u0648\u0631\u0648\u0633\u064A\u0627 \u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F",
    previousClubAr: "\u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0646\u0645\u0633\u0627",
    nationalityCode: "AT",
    shirtNumber: 20,
    kitPrimary: "#E8C52E",
    kitSecondary: "#181818",
    kitPattern: "solid",
    summaryAr: "\u0646\u062C\u0645 \u0627\u0644\u0646\u0645\u0633\u0627 \u0648\u062F\u0648\u0631\u062A\u0645\u0648\u0646\u062F \u0628\u0644\u064A\u0627\u0642\u0629 \u0628\u062F\u0646\u064A\u0629 \u0639\u0627\u0644\u064A\u0629 \u0648\u062A\u0633\u062F\u064A\u062F\u0627\u062A \u0642\u0648\u064A\u0629."
  },
  {
    id: "zielinski",
    nameAr: "\u0628\u064A\u0648\u062A\u0631 \u0632\u064A\u0644\u064A\u0646\u0633\u0643\u064A",
    nameEn: "Piotr Zieli\u0144ski",
    wikiTitle: "Piotr Zieli\u0144ski",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    difficulty: "hard",
    rating: 83,
    clubAr: "\u0625\u0646\u062A\u0631 \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u0646\u0627\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0628\u0648\u0644\u0646\u062F\u0627",
    nationalityCode: "PL",
    shirtNumber: 7,
    kitPrimary: "#0D2F78",
    kitSecondary: "#11161C",
    kitPattern: "stripes",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648 \u0645\u0639 \u0646\u0627\u0628\u0648\u0644\u064A\u060C \u0644\u0627\u0639\u0628 \u0648\u0633\u0637 \u0630\u0648 \u0642\u062F\u0645\u064A\u0646 \u0645\u062A\u0648\u0627\u0632\u0646\u062A\u064A\u0646 \u0648\u0645\u0647\u0627\u0631\u0629 \u0647\u0627\u062F\u0626\u0629."
  },
  {
    id: "pellegrini",
    nameAr: "\u0644\u0648\u0631\u064A\u0646\u0632\u0648 \u0628\u064A\u0644\u064A\u063A\u0631\u064A\u0646\u064A",
    nameEn: "Lorenzo Pellegrini",
    wikiTitle: "Lorenzo Pellegrini",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    difficulty: "hard",
    rating: 81,
    clubAr: "\u0631\u0648\u0645\u0627",
    previousClubAr: "\u0633\u0627\u0633\u0648\u0644\u0648",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 7,
    kitPrimary: "#8E1F2F",
    kitSecondary: "#E7B422",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0631\u0648\u0645\u0627 \u0648\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 \u0645\u062A\u0642\u0646 \u0644\u0644\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0629 \u0648\u0627\u0644\u0643\u0631\u0627\u062A \u0627\u0644\u0639\u0631\u0636\u064A\u0629."
  },
  {
    id: "eze",
    nameAr: "\u0625\u064A\u0628\u064A\u0631\u064A\u062A\u0634\u064A \u0625\u064A\u0632\u064A",
    nameEn: "Eberechi Eze",
    wikiTitle: "Eberechi Eze",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0647\u062C\u0648\u0645\u064A",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0643\u0631\u064A\u0633\u062A\u0627\u0644 \u0628\u0627\u0644\u0627\u0633",
    previousClubAr: "\u0643\u0648\u064A\u0646\u0632 \u0628\u0627\u0631\u0643 \u0631\u064A\u0646\u062C\u0631\u0632",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 10,
    kitPrimary: "#1B458F",
    kitSecondary: "#C4122E",
    kitPattern: "stripes",
    summaryAr: "\u0645\u0648\u0647\u0628\u0629 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0623\u0646\u064A\u0642\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u0648\u063A\u0629 \u0648\u0635\u0646\u0627\u0639\u0629 \u0627\u0644\u0641\u0631\u0635 \u0627\u0644\u0641\u0631\u062F\u064A\u0629."
  },
  {
    id: "palacios",
    nameAr: "\u0625\u064A\u0632\u064A\u0643\u064A\u064A\u0644 \u0628\u0627\u0644\u0627\u0633\u064A\u0648\u0633",
    nameEn: "Exequiel Palacios",
    wikiTitle: "Exequiel Palacios",
    position: "MID",
    subPosition: "\u0648\u0633\u0637 \u0645\u062D\u0648\u0631\u064A",
    tier: "alt",
    difficulty: "hard",
    rating: 83,
    clubAr: "\u0628\u0627\u064A\u0631 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646",
    previousClubAr: "\u0631\u064A\u0641\u0631 \u0628\u0644\u064A\u062A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
    nationalityCode: "AR",
    shirtNumber: 25,
    kitPrimary: "#C61F25",
    kitSecondary: "#151515",
    kitPattern: "solid",
    summaryAr: "\u0628\u0637\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0631\u0643\u064A\u0632\u0629 \u0648\u0633\u0637 \u0644\u064A\u0641\u0631\u0643\u0648\u0632\u0646 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A."
  },
  {
    id: "savanier",
    nameAr: "\u062A\u064A\u062C\u064A \u0633\u0627\u0641\u0627\u0646\u064A\u064A\u0647",
    nameEn: "T\xE9ji Savanier",
    wikiTitle: "T\xE9ji Savanier",
    position: "MID",
    subPosition: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628",
    tier: "alt",
    difficulty: "hard",
    rating: 80,
    clubAr: "\u0645\u0648\u0646\u0628\u0644\u064A\u064A\u0647",
    previousClubAr: "\u0646\u064A\u0645 \u0623\u0648\u0644\u0645\u0628\u064A\u0643",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0641\u0631\u0646\u0633\u0627",
    nationalityCode: "FR",
    shirtNumber: 11,
    kitPrimary: "#132245",
    kitSecondary: "#E77B22",
    kitPattern: "solid",
    summaryAr: "\u0635\u0627\u0646\u0639 \u0623\u0644\u0639\u0627\u0628 \u0645\u0648\u0646\u0628\u0644\u064A\u064A\u0647 \u0648\u062E\u0628\u064A\u0631 \u0627\u0644\u0631\u0643\u0644\u0627\u062A \u0627\u0644\u062D\u0631\u0629 \u0648\u0627\u0644\u062A\u0645\u0631\u064A\u0631\u0627\u062A \u0627\u0644\u0628\u064A\u0646\u064A\u0629."
  },
  {
    id: "prodl-bastoni-dante",
    nameAr: "\u062F\u0627\u0646\u062A\u064A",
    nameEn: "Dante",
    wikiTitle: "Dante (footballer)",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    difficulty: "hard",
    rating: 79,
    clubAr: "\u0646\u064A\u0633",
    previousClubAr: "\u0641\u0648\u0644\u0641\u0633\u0628\u0648\u0631\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
    nationalityCode: "BR",
    shirtNumber: 4,
    kitPrimary: "#C81D25",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0642\u0627\u0626\u062F \u0646\u064A\u0633 \u0627\u0644\u0645\u062E\u0636\u0631\u0645 \u0648\u0628\u0637\u0644 \u062B\u0644\u0627\u062B\u064A\u0629 \u0628\u0627\u064A\u0631\u0646 \u0645\u064A\u0648\u0646\u062E 2013."
  },
  {
    id: "karsdorp-di-lorenzo",
    nameAr: "\u062C\u064A\u0648\u0641\u0627\u0646\u064A \u062F\u064A \u0644\u0648\u0631\u064A\u0646\u0632\u0648",
    nameEn: "Giovanni Di Lorenzo",
    wikiTitle: "Giovanni Di Lorenzo",
    position: "DEF",
    subPosition: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0646\u0627\u0628\u0648\u0644\u064A",
    previousClubAr: "\u0625\u0645\u0628\u0648\u0644\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 22,
    kitPrimary: "#19A0E3",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u0642\u0627\u0626\u062F \u0646\u0627\u0628\u0648\u0644\u064A \u0627\u0644\u0645\u062A\u0648\u062C \u0628\u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648 \u0648\u0628\u0637\u0644 \u064A\u0648\u0631\u0648 2020 \u0645\u0639 \u0625\u064A\u0637\u0627\u0644\u064A\u0627."
  },
  {
    id: "tomori",
    nameAr: "\u0641\u064A\u0643\u0627\u064A\u0648 \u062A\u0648\u0645\u0648\u0631\u064A",
    nameEn: "Fikayo Tomori",
    wikiTitle: "Fikayo Tomori",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0625\u064A\u0647 \u0633\u064A \u0645\u064A\u0644\u0627\u0646",
    previousClubAr: "\u062A\u0634\u064A\u0644\u0633\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
    nationalityCode: "GB",
    shirtNumber: 23,
    kitPrimary: "#C62828",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0633\u0631\u064A\u0639 \u0648\u0623\u062D\u062F \u0623\u0639\u0645\u062F\u0629 \u062F\u0641\u0627\u0639 \u0645\u064A\u0644\u0627\u0646 \u0641\u064A \u0644\u0642\u0628 \u0627\u0644\u062F\u0648\u0631\u064A."
  },
  {
    id: "pau-torres",
    nameAr: "\u0628\u0627\u0648 \u062A\u0648\u0631\u064A\u0633",
    nameEn: "Pau Torres",
    wikiTitle: "Pau Torres",
    position: "DEF",
    subPosition: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639",
    tier: "alt",
    difficulty: "hard",
    rating: 82,
    clubAr: "\u0623\u0633\u062A\u0648\u0646 \u0641\u064A\u0644\u0627",
    previousClubAr: "\u0641\u064A\u0627\u0631\u064A\u0627\u0644",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
    nationalityCode: "ES",
    shirtNumber: 14,
    kitPrimary: "#670E36",
    kitSecondary: "#95BFE5",
    kitPattern: "solid",
    summaryAr: "\u0645\u062F\u0627\u0641\u0639 \u0623\u0639\u0633\u0631 \u062F\u0642\u064A\u0642 \u0627\u0644\u062A\u0645\u0631\u064A\u0631\u060C \u0631\u0643\u064A\u0632\u0629 \u062F\u0641\u0627\u0639 \u0641\u064A\u0627\u0631\u064A\u0627\u0644 \u0633\u0627\u0628\u0642\u0627\u064B \u0648\u0623\u0633\u062A\u0648\u0646 \u0641\u064A\u0644\u0627 \u062D\u0627\u0644\u064A\u0627\u064B."
  },
  {
    id: "maignan-bounou-carnesecchi",
    nameAr: "\u0645\u0627\u0631\u0643\u0648 \u0643\u0627\u0631\u0646\u064A\u0633\u0643\u064A",
    nameEn: "Marco Carnesecchi",
    wikiTitle: "Marco Carnesecchi",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    difficulty: "hard",
    rating: 80,
    clubAr: "\u0623\u062A\u0627\u0644\u0627\u0646\u062A\u0627",
    previousClubAr: "\u0643\u0631\u064A\u0645\u0648\u0646\u064A\u0632\u064A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0625\u064A\u0637\u0627\u0644\u064A\u0627",
    nationalityCode: "IT",
    shirtNumber: 29,
    kitPrimary: "#1A479C",
    kitSecondary: "#151515",
    kitPattern: "stripes",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0623\u062A\u0627\u0644\u0627\u0646\u062A\u0627 \u0627\u0644\u0634\u0627\u0628 \u0627\u0644\u0645\u062A\u0623\u0644\u0642 \u0641\u064A \u0627\u0644\u0643\u0627\u0644\u062A\u0634\u064A\u0648 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644."
  },
  {
    id: "bauman",
    nameAr: "\u0623\u0648\u0644\u064A\u0641\u0631 \u0628\u0627\u0648\u0645\u0627\u0646",
    nameEn: "Oliver Baumann",
    wikiTitle: "Oliver Baumann",
    position: "GK",
    subPosition: "\u062D\u0627\u0631\u0633 \u0645\u0631\u0645\u0649",
    tier: "alt",
    difficulty: "hard",
    rating: 80,
    clubAr: "\u0647\u0648\u0641\u0646\u0647\u0627\u064A\u0645",
    previousClubAr: "\u0641\u0631\u0627\u064A\u0628\u0648\u0631\u063A",
    leagueAr: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A",
    leagueGroup: "top5",
    nationalityAr: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
    nationalityCode: "DE",
    shirtNumber: 1,
    kitPrimary: "#1C63B7",
    kitSecondary: "#FFFFFF",
    kitPattern: "solid",
    summaryAr: "\u062D\u0627\u0631\u0633 \u0647\u0648\u0641\u0646\u0647\u0627\u064A\u0645 \u0627\u0644\u0645\u062E\u0636\u0631\u0645 \u0648\u0623\u062D\u062F \u0623\u0643\u062B\u0631 \u0627\u0644\u062D\u0631\u0627\u0633 \u062A\u0635\u062F\u064A\u0627\u064B \u0641\u064A \u0627\u0644\u0628\u0648\u0646\u062F\u0633\u0644\u064A\u063A\u0627."
  }
];

// src/data/verifiedPhotos.ts
var VERIFIED_PLAYER_PHOTOS = {
  "abdallah-nasib": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Abdallah_Nasib.png/500px-Abdallah_Nasib.png",
  "abdelmonem": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Abdelmonem_asse_ogcn_2425.png/500px-Abdelmonem_asse_ogcn_2425.png",
  "aboutrika": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Aboutrika2011.jpg/500px-Aboutrika2011.jpg",
  "abu-laila": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Asian_Nations_Cup_-_Jordan_and_South_Korea_%2853%29_%28cropped%29.jpg/500px-Asian_Nations_Cup_-_Jordan_and_South_Korea_%2853%29_%28cropped%29.jpg",
  "afsha": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Mohamed_Magdy2.jpg/500px-Mohamed_Magdy2.jpg",
  "aguerd": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Nayef_Aguerd_vs_Niger%2C_5_Sept_2025.jpg/500px-Nayef_Aguerd_vs_Niger%2C_5_Sept_2025.jpg",
  "ahmed-hassan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/%D8%A3%D8%AD%D9%85%D8%AF_%D8%AD%D8%B3%D9%86_%D9%84%D8%A7%D8%B9%D8%A8_%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8_%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A_%28cropped%29.png/500px-%D8%A3%D8%AD%D9%85%D8%AF_%D8%AD%D8%B3%D9%86_%D9%84%D8%A7%D8%B9%D8%A8_%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8_%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A_%28cropped%29.png",
  "akanji": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2792_%28Manuel_Akanji%29.jpg/500px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2792_%28Manuel_Akanji%29.jpg",
  "akram-afif": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Akram_Afif_Canada_v_Qatar_18_June_2026-114_%28cropped%29.jpg/500px-Akram_Afif_Canada_v_Qatar_18_June_2026-114_%28cropped%29.jpg",
  "al-bulayhi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Saudi_Arabia_v_Oman_%2813%29_%28cropped%29.jpg/500px-Saudi_Arabia_v_Oman_%2813%29_%28cropped%29.jpg",
  "al-buraikan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Firas_Al-Buraikan_2026.jpg/500px-Firas_Al-Buraikan_2026.jpg",
  "al-fakhouri": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Week_3_of_the_second_level_of_the_AFC_Champions_League%3B_Esteghlal_2_-_0_Al-Wehdat_Avash_27_%28cropped%29.jpg/500px-Week_3_of_the_second_level_of_the_AFC_Champions_League%3B_Esteghlal_2_-_0_Al-Wehdat_Avash_27_%28cropped%29.jpg",
  "al-owais": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Mohammed_Al-Owais_2018.jpg/500px-Mohammed_Al-Owais_2018.jpg",
  "al-taamari": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Al_taamari_asse_mhsc_2425.png/500px-Al_taamari_asse_mhsc_2425.png",
  "alaba": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_David_Alaba_850_1632.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_David_Alaba_850_1632.jpg",
  "alexander-arnold": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Trent_Alexander-Arnold_2018_%28cropped%29.jpg/500px-Trent_Alexander-Arnold_2018_%28cropped%29.jpg",
  "ali-mabkhout": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Lebanon_v_United_Arab_Emirates%2C_16_November_2021_32_%28Ali_Mabkhout%29.jpg/500px-Lebanon_v_United_Arab_Emirates%2C_16_November_2021_32_%28Ali_Mabkhout%29.jpg",
  "ali-olwan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Ali_Olwan.png/500px-Ali_Olwan.png",
  "alisson": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg/500px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg",
  "almoez-ali": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Almoez_Ali_2026.jpg/500px-Almoez_Ali_2026.jpg",
  "alphonso-davies": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Alphonso_Davies_Canada_v_Qatar_18_June_2026-007_%28cropped%29.jpg/500px-Alphonso_Davies_Canada_v_Qatar_18_June_2026-007_%28cropped%29.jpg",
  "amer-shafi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/AUS-JOR_20190106_Asian_Cup_1.jpg/500px-AUS-JOR_20190106_Asian_Cup_1.jpg",
  "amrabat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Sofyan_Amrabat_Brazil_V_Morocco_13_June_2026-63.jpg/500px-Sofyan_Amrabat_Brazil_V_Morocco_13_June_2026-63.jpg",
  "anas-bani-yaseen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Anas_Bany_Yaseen_%282013%29.jpg/500px-Anas_Bany_Yaseen_%282013%29.jpg",
  "aouar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Houssem_Aouar_in_2024.jpg/500px-Houssem_Aouar_in_2024.jpg",
  "araujo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/FC_Red_Bull_Salzburg_gegen_CF_Barcelona_%28Testspiel_4._August_2021%29_45_%28cropped%29.jpg/500px-FC_Red_Bull_Salzburg_gegen_CF_Barcelona_%28Testspiel_4._August_2021%29_45_%28cropped%29.jpg",
  "attiyat-allah": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Yahya25.jpg/500px-Yahya25.jpg",
  "baha-abdel-rahman": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Baha%27_Abdel-Rahman.jpg/500px-Baha%27_Abdel-Rahman.jpg",
  "bale": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg/500px-2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg",
  "barcola": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Bradley_Barcola_France_v_Spain_7.24.26-112_%28cropped%29.jpg/500px-Bradley_Barcola_France_v_Spain_7.24.26-112_%28cropped%29.jpg",
  "barella": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Nicol%C3%B2_Barella_in_2021_%28cropped_2%29.jpg/500px-Nicol%C3%B2_Barella_in_2021_%28cropped_2%29.jpg",
  "barsham": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Meshaal_Barsham_Canada_v_Qatar_18_June_2026-006.jpg/500px-Meshaal_Barsham_Canada_v_Qatar_18_June_2026-006.jpg",
  "bastoni": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Norway_Italy_-_June_2025_A_36_%28cropped%29.jpg/500px-Norway_Italy_-_June_2025_A_36_%28cropped%29.jpg",
  "bauman": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Oliver_Baumann_Ecuador_v_Germany_25_June_2026-066.jpg/500px-Oliver_Baumann_Ecuador_v_Germany_25_June_2026-066.jpg",
  "bellingham": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/500px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg",
  "ben-white": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Ben_White_2018.jpg/500px-Ben_White_2018.jpg",
  "bennacer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/BennacerLeB2022.jpg/500px-BennacerLeB2022.jpg",
  "bento": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Esteghlal_F.C._v_Al_Nassr_FC%2C_3_March_2025_%28Bento_Matheus_Krepski%29.jpg/500px-Esteghlal_F.C._v_Al_Nassr_FC%2C_3_March_2025_%28Bento_Matheus_Krepski%29.jpg",
  "benzema": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/500px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg",
  "berardi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Domenico_Berardi%2C_Palazzo_Chigi%2C_2021.jpg/500px-Domenico_Berardi%2C_Palazzo_Chigi%2C_2021.jpg",
  "bernardo-silva": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg/500px-Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg",
  "bounou": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Yassine_Bounou_Brazil_V_Morocco_13_June_2026-169.jpg/500px-Yassine_Bounou_Brazil_V_Morocco_13_June_2026-169.jpg",
  "bowen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/JarrodBowen2023_%28cropped%29.jpeg/500px-JarrodBowen2023_%28cropped%29.jpeg",
  "brahim-diaz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Brahim_Diaz_Morocco_v_Norway_7_June_2026-36_%28cropped_3-4%29.jpg/500px-Brahim_Diaz_Morocco_v_Norway_7_June_2026-36_%28cropped_3-4%29.jpg",
  "brandt": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/2019-06-11_Fu%C3%9Fball%2C_M%C3%A4nner%2C_L%C3%A4nderspiel%2C_Deutschland-Estland_StP_2066_LR10_by_Stepro.jpg/500px-2019-06-11_Fu%C3%9Fball%2C_M%C3%A4nner%2C_L%C3%A4nderspiel%2C_Deutschland-Estland_StP_2066_LR10_by_Stepro.jpg",
  "bremer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Bremer_Brazil_V_Morocco_13_June_2026-143_%28cropped%29.jpg/500px-Bremer_Brazil_V_Morocco_13_June_2026-143_%28cropped%29.jpg",
  "brozovic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Marcelo_Brozovi%C4%87_2021_%28cropped%29.jpg/500px-Marcelo_Brozovi%C4%87_2021_%28cropped%29.jpg",
  "bruno-fernandes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Bruno_Fernandes_USMNT_v_Portugal_Mar_31_2026-27_%28cropped%29.jpg/500px-Bruno_Fernandes_USMNT_v_Portugal_Mar_31_2026-27_%28cropped%29.jpg",
  "bruno-guimaraes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Bruno_Guimaraes_Brazil_V_Morocco_13_June_2026-78_%28cropped%29.jpg/500px-Bruno_Guimaraes_Brazil_V_Morocco_13_June_2026-78_%28cropped%29.jpg",
  "buffon": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg/500px-Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg",
  "cafu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg/500px-Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg",
  "caicedo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Moises_Caicedo_Ecuador_v_Germany_25_June_2026-051_%28cropped%29.jpg/500px-Moises_Caicedo_Ecuador_v_Germany_25_June_2026-051_%28cropped%29.jpg",
  "calafiori": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/1_Riccardo_Calafiori_2026_%28cropped%29.jpg/500px-1_Riccardo_Calafiori_2026_%28cropped%29.jpg",
  "calhanoglu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/AUT_vs._TUR_2016-03-29_%28342%29.jpg/500px-AUT_vs._TUR_2016-03-29_%28342%29.jpg",
  "camavinga": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Ofrenda_de_la_Liga_y_la_Champions-13-L.Mill%C3%A1n_%2852109790215%29_%28cropped%29.jpg/500px-Ofrenda_de_la_Liga_y_la_Champions-13-L.Mill%C3%A1n_%2852109790215%29_%28cropped%29.jpg",
  "cancelo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Joao_Cancelo_Croatia_v_Portugal_2_July_2026-220.jpg/500px-Joao_Cancelo_Croatia_v_Portugal_2_July_2026-220.jpg",
  "carvajal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg",
  "casemiro": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg/500px-Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg",
  "casillas": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Iker-Casillas-SportsTrade-2021-cropped.jpg/500px-Iker-Casillas-SportsTrade-2021-cropped.jpg",
  "casteels": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/FC_Salzburg_gegen_VfL_Wolfsburg_%28CL-Gruppenphase_20._Oktober_2021%29_75.jpg/500px-FC_Salzburg_gegen_VfL_Wolfsburg_%28CL-Gruppenphase_20._Oktober_2021%29_75.jpg",
  "chevalier": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Chevalier_ASSE_losc_2425_%28cropped%29.jpg/500px-Chevalier_ASSE_losc_2425_%28cropped%29.jpg",
  "courtois": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Thibaut_Courtois_Belgium_v_USA_6_July_2026-076_%28cropped%29.jpg/500px-Thibaut_Courtois_Belgium_v_USA_6_July_2026-076_%28cropped%29.jpg",
  "cubarsi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Pau_Cubarsi_Argentina_v_Spain_19_July_2026-181_%28cropped%29.jpg/500px-Pau_Cubarsi_Argentina_v_Spain_19_July_2026-181_%28cropped%29.jpg",
  "dani-olmo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Dani_Olmo_France_v_Spain_7.24.26-176_%28cropped%29.jpg/500px-Dani_Olmo_France_v_Spain_7.24.26-176_%28cropped%29.jpg",
  "darwin-nunez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Darwin_N%C3%BA%C3%B1ez_%28cropped%29.jpg/500px-Darwin_N%C3%BA%C3%B1ez_%28cropped%29.jpg",
  "david-raya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/David_Raya_Argentina_v_Spain_19_July_2026-003_%28cropped%29.jpg/500px-David_Raya_Argentina_v_Spain_19_July_2026-003_%28cropped%29.jpg",
  "de-bruyne": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg",
  "de-jong": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/%D0%9C%D0%B0%D1%82%D1%87_%C2%AB%D0%94%D0%B8%D0%BD%D0%B0%D0%BC%D0%BE%C2%BB_-_%C2%AB%D0%91%D0%B0%D1%80%D1%81%D0%B5%D0%BB%D0%BE%D0%BD%D0%B0%C2%BB_0-1._2_%D0%BD%D0%BE%D1%8F%D0%B1%D1%80%D1%8F_2021_%D0%B3%D0%BE%D0%B4%D0%B0._II_%E2%80%94_1289671_%28cropped%29.jpg/500px-%D0%9C%D0%B0%D1%82%D1%87_%C2%AB%D0%94%D0%B8%D0%BD%D0%B0%D0%BC%D0%BE%C2%BB_-_%C2%AB%D0%91%D0%B0%D1%80%D1%81%D0%B5%D0%BB%D0%BE%D0%BD%D0%B0%C2%BB_0-1._2_%D0%BD%D0%BE%D1%8F%D0%B1%D1%80%D1%8F_2021_%D0%B3%D0%BE%D0%B4%D0%B0._II_%E2%80%94_1289671_%28cropped%29.jpg",
  "de-paul": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Rodrigo_De_Paul_Argentina_v_Spain_19_July_2026-159.jpg/500px-Rodrigo_De_Paul_Argentina_v_Spain_19_July_2026-159.jpg",
  "del-piero": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg",
  "dembele": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29.jpg/500px-Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29.jpg",
  "demiral": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Merih_Demiral_2026.jpg/500px-Merih_Demiral_2026.jpg",
  "diaby": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Moussa_Diaby%2C_2022-07-31%2C_Saisoner%C3%B6ffnung_Bayer_04%2C_Leverkusen_%281%29.jpg/500px-Moussa_Diaby%2C_2022-07-31%2C_Saisoner%C3%B6ffnung_Bayer_04%2C_Leverkusen_%281%29.jpg",
  "dida": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Dida-wikipedia_%28cropped_2%29.png/500px-Dida-wikipedia_%28cropped_2%29.png",
  "dimarco": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Norway_Italy_-_June_2025_A_26_%28cropped%29.jpg/500px-Norway_Italy_-_June_2025_A_26_%28cropped%29.jpg",
  "doku": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/J%C3%A9r%C3%A9my_Doku_USMNT_v_Belgium_Mar_28_2026-27_%28cropped%29.jpg/500px-J%C3%A9r%C3%A9my_Doku_USMNT_v_Belgium_Mar_28_2026-27_%28cropped%29.jpg",
  "donnarumma": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg/500px-Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg",
  "dovbyk": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Artem_Dovbyk_2025_%28cropped%29.jpeg/500px-Artem_Dovbyk_2025_%28cropped%29.jpeg",
  "drogba": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Didier_Drogba_%282019%29_%28cropped2%29.jpg/500px-Didier_Drogba_%282019%29_%28cropped2%29.jpg",
  "dybala": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/%D0%9C%D0%B0%D1%82%D1%87_%C2%AB%D0%94%D0%B8%D0%BD%D0%B0%D0%BC%D0%BE%C2%BB_-_%C2%AB%D0%AE%D0%B2%D0%B5%D0%BD%D1%82%D1%83%D1%81%C2%BB_0-2._20_%D0%BE%D0%BA%D1%82%D1%8F%D0%B1%D1%80%D1%8F_2020_%D0%B3%D0%BE%D0%B4%D0%B0_%E2%80%94_1153905_%28cropped%29.jpg/500px-%D0%9C%D0%B0%D1%82%D1%87_%C2%AB%D0%94%D0%B8%D0%BD%D0%B0%D0%BC%D0%BE%C2%BB_-_%C2%AB%D0%AE%D0%B2%D0%B5%D0%BD%D1%82%D1%83%D1%81%C2%BB_0-2._20_%D0%BE%D0%BA%D1%82%D1%8F%D0%B1%D1%80%D1%8F_2020_%D0%B3%D0%BE%D0%B4%D0%B0_%E2%80%94_1153905_%28cropped%29.jpg",
  "ederson": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Ederson_Brazil_V_Morocco_13_June_2026-14_%28cropped%29.jpg/500px-Ederson_Brazil_V_Morocco_13_June_2026-14_%28cropped%29.jpg",
  "ehsan-haddad": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Ihsan_Haddad.jpg/500px-Ihsan_Haddad.jpg",
  "el-hadary": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Essam_El-Hadary.jpg/500px-Essam_El-Hadary.jpg",
  "el-shenawy": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Mohamed_El_Shenawy_Argentina_v_Egypt_7_July_2026-015.jpg/500px-Mohamed_El_Shenawy_Argentina_v_Egypt_7_July_2026-015.jpg",
  "emam-ashour": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Emam_Ashour_Argentina_v_Egypt_7_July_2026-099.jpg/500px-Emam_Ashour_Argentina_v_Egypt_7_July_2026-099.jpg",
  "emiliano-martinez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg/500px-Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg",
  "enzo-fernandez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Enzo_Fernandez_Argentina_v_Spain_19_July_2026-050_%28cropped%29.jpg/500px-Enzo_Fernandez_Argentina_v_Spain_19_July_2026-050_%28cropped%29.jpg",
  "etoo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg",
  "eze": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Eberechi_Eze_England_v_Ghana_23_June_2026-039.jpg/500px-Eberechi_Eze_England_v_Ghana_23_June_2026-039.jpg",
  "fabian-ruiz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Fabian_Ruiz_Argentina_v_Spain_19_July_2026-315_%28cropped%29.jpg/500px-Fabian_Ruiz_Argentina_v_Spain_19_July_2026-315_%28cropped%29.jpg",
  "fabinho": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Fabinho_Brazil_V_Morocco_13_June_2026-70.jpg/500px-Fabinho_Brazil_V_Morocco_13_June_2026-70.jpg",
  "ferland-mendy": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Ofrenda_de_la_Liga_y_la_Champions-49-L.Mill%C3%A1n_%2852109311048%29_%28Ferland_Mendy%29.jpg/500px-Ofrenda_de_la_Liga_y_la_Champions-49-L.Mill%C3%A1n_%2852109311048%29_%28Ferland_Mendy%29.jpg",
  "firmino": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg",
  "foden": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2613%2C_Phil_Foden.jpg/500px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2613%2C_Phil_Foden.jpg",
  "frimpong": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Jeremie_Frimpong_04012026_%283%29_%28cropped%29.jpg/500px-Jeremie_Frimpong_04012026_%283%29_%28cropped%29.jpg",
  "gabriel": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Gabriel_Magalhaes_Brazil_V_Morocco_13_June_2026-132_%28cropped%29.jpg/500px-Gabriel_Magalhaes_Brazil_V_Morocco_13_June_2026-132_%28cropped%29.jpg",
  "gakpo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Cody_Gakpo_Liverpool_FC_20261103_%281%29_%28cropped%29.JPG/500px-Cody_Gakpo_Liverpool_FC_20261103_%281%29_%28cropped%29.JPG",
  "gavi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Gavi_Argentina_v_Spain_19_July_2026-013.jpg/500px-Gavi_Argentina_v_Spain_19_July_2026-013.jpg",
  "gerard-moreno": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_138_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_138_%28cropped%29.jpg",
  "gerrard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Steven_Gerrard_2018.jpg/500px-Steven_Gerrard_2018.jpg",
  "gravenberch": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/2022-07-30_Fu%C3%9Fball%2C_M%C3%A4nner%2C_DFL-Supercup%2C_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3342_by_Stepro_%28cropped%29.jpg/500px-2022-07-30_Fu%C3%9Fball%2C_M%C3%A4nner%2C_DFL-Supercup%2C_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3342_by_Stepro_%28cropped%29.jpg",
  "griezmann": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/FRA-ARG_%2810%29_%28cropped%29.jpg/500px-FRA-ARG_%2810%29_%28cropped%29.jpg",
  "grimaldo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Alex_Grimaldo_Argentina_v_Spain_19_July_2026-314.jpg/500px-Alex_Grimaldo_Argentina_v_Spain_19_July_2026-314.jpg",
  "guirassy": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Serhou_Guirassy_2024_%28cropped%29.jpg/500px-Serhou_Guirassy_2024_%28cropped%29.jpg",
  "gundogan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg/500px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg",
  "gvardiol": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Josko_Gvardiol_Croatia_v_Portugal_2_July_2026-262.jpg/500px-Josko_Gvardiol_Croatia_v_Portugal_2_July_2026-262.jpg",
  "haaland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg",
  "hakimi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg/500px-Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg",
  "hassan-al-haydos": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Qatar_-_Japan%2C_AFC_Asian_Cup_2019_58_-_Hassan_Al_Haydos.jpg/500px-Qatar_-_Japan%2C_AFC_Asian_Cup_2019_58_-_Hassan_Al_Haydos.jpg",
  "havertz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Kai_Havertz_Ecuador_v_Germany_25_June_2026-118.jpg/500px-Kai_Havertz_Ecuador_v_Germany_25_June_2026-118.jpg",
  "hazard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/500px-Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg",
  "henry": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/500px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg",
  "hussein-el-shahat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/El_Shahat.jpg/500px-El_Shahat.jpg",
  "iago-aspas": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Partido_Galicia_-_Panam%C3%A1_en_Bala%C3%ADdos_182_%28cropped%29.jpg/500px-Partido_Galicia_-_Panam%C3%A1_en_Bala%C3%ADdos_182_%28cropped%29.jpg",
  "ibanez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Ibanez_Brazil_V_Morocco_13_June_2026-66.jpg/500px-Ibanez_Brazil_V_Morocco_13_June_2026-66.jpg",
  "ibrahimovic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg",
  "iniesta": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg",
  "isak": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Alexander_Isak_-_Sweden_-_Greece21_%28cropped%29.jpg/500px-Alexander_Isak_-_Sweden_-_Greece21_%28cropped%29.jpg",
  "ivan-toney": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Ivan_Toney_England_v_Ghana_23_June_2026-051.jpg/500px-Ivan_Toney_England_v_Ghana_23_June_2026-051.jpg",
  "jabrane": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Jabrane.jpg/500px-Jabrane.jpg",
  "james": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Reece_James_England_v_Ghana_23_June_2026-248_%28cropped%29.jpg/500px-Reece_James_England_v_Ghana_23_June_2026-248_%28cropped%29.jpg",
  "joao-neves": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Joao_Neves_Croatia_v_Portugal_2_July_2026-102_%28cropped%29.jpg/500px-Joao_Neves_Croatia_v_Portugal_2_July_2026-102_%28cropped%29.jpg",
  "jonathan-david": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Jonathan_David_Canada_v_Qatar_18_June_2026-242_%28cropped%29.jpg/500px-Jonathan_David_Canada_v_Qatar_18_June_2026-242_%28cropped%29.jpg",
  "julian-alvarez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Julian_Alvarez_Argentina_v_Spain_19_July_2026-052_%28cropped%29.jpg/500px-Julian_Alvarez_Argentina_v_Spain_19_July_2026-052_%28cropped%29.jpg",
  "kaabi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Ayoub_El_Kaabi_France_v_Morocco_9_July_2026-131.jpg/500px-Ayoub_El_Kaabi_France_v_Morocco_9_July_2026-131.jpg",
  "kahn": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/2022-07-30_Fu%C3%9Fball%2C_M%C3%A4nner%2C_DFL-Supercup%2C_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3179_by_Stepro.jpg/500px-2022-07-30_Fu%C3%9Fball%2C_M%C3%A4nner%2C_DFL-Supercup%2C_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3179_by_Stepro.jpg",
  "kane": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg",
  "kano": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Mohamed_Kanno_Fifa_World_Cup_2026_%28cropped%29.jpg/500px-Mohamed_Kanno_Fifa_World_Cup_2026_%28cropped%29.jpg",
  "kante": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/N%27Golo_Kante_France_v_Senegal_16_June_2026-397.jpg/500px-N%27Golo_Kante_France_v_Senegal_16_June_2026-397.jpg",
  "karsdorp-di-lorenzo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Norway_Italy_-_June_2025_A_20_-_Giovanni_Di_Lorenzo.jpg/500px-Norway_Italy_-_June_2025_A_20_-_Giovanni_Di_Lorenzo.jpg",
  "kessie": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Franck_Kessie_Cote_D%27Ivoire_v_Ecuador_14_June_2026-15_%28cropped%29.jpg/500px-Franck_Kessie_Cote_D%27Ivoire_v_Ecuador_14_June_2026-15_%28cropped%29.jpg",
  "kim-min-jae": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/FC_Red_Bull_Salzburg_gegen_Bayern_M%C3%BCnchen_%282025-01-06_Testspiel%29_26.jpg/500px-FC_Red_Bull_Salzburg_gegen_Bayern_M%C3%BCnchen_%282025-01-06_Testspiel%29_26.jpg",
  "kimmich": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Joshua_Kimmich_Ecuador_v_Germany_25_June_2026-149.jpg/500px-Joshua_Kimmich_Ecuador_v_Germany_25_June_2026-149.jpg",
  "kobel": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93090.jpg/500px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93090.jpg",
  "koke": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Koke_2019.jpg/500px-Koke_2019.jpg",
  "kolo-muani": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Randal_Kolo_Muani_2020.jpg/500px-Randal_Kolo_Muani_2020.jpg",
  "konate": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Ibrahima_Konate_France_v_Senegal_16_June_2026-516_%28cropped%29.jpg/500px-Ibrahima_Konate_France_v_Senegal_16_June_2026-516_%28cropped%29.jpg",
  "koulibaly": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Kalidou_Koulibaly_France_v_Senegal_16_June_2026-370_%28cropped%29.jpg/500px-Kalidou_Koulibaly_France_v_Senegal_16_June_2026-370_%28cropped%29.jpg",
  "kounde": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Jules_Kounde_France_v_Senegal_16_June_2026-449_%28cropped%29.jpg/500px-Jules_Kounde_France_v_Senegal_16_June_2026-449_%28cropped%29.jpg",
  "kovacic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Mateo_Kovacic_Croatia_v_Portugal_2_July_2026-132.jpg/500px-Mateo_Kovacic_Croatia_v_Portugal_2_July_2026-132.jpg",
  "kroos": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Toni_Kroos_Real_Madrid_2021.jpg/500px-Toni_Kroos_Real_Madrid_2021.jpg",
  "kubot": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Takefusa_Kubo.jpg/500px-Takefusa_Kubo.jpg",
  "kvaratskhelia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Kvaratskhelia_asse_psg_2425.png/500px-Kvaratskhelia_asse_psg_2425.png",
  "kyle-walker": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Kyle_Walker.jpg/500px-Kyle_Walker.jpg",
  "lacazette": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Lacazette_asse_ol_2425.png/500px-Lacazette_asse_ol_2425.png",
  "lahm": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Philipp_Lahm_auf_der_Berlinale_2024%2C_Ausschnitt.jpg/500px-Philipp_Lahm_auf_der_Berlinale_2024%2C_Ausschnitt.jpg",
  "lampard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Frank_Lampard_2019.jpg/500px-Frank_Lampard_2019.jpg",
  "laporte": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Aymeric_Laporte_Argentina_v_Spain_19_July_2026-067_%28cropped%29.jpg/500px-Aymeric_Laporte_Argentina_v_Spain_19_July_2026-067_%28cropped%29.jpg",
  "lautaro": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg/500px-Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg",
  "lewandowski": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg",
  "lisandro-martinez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Lisandro_Martinez_Argentina_v_Egypt_7_July_2026-343_%28cropped%29.jpg/500px-Lisandro_Martinez_Argentina_v_Egypt_7_July_2026-343_%28cropped%29.jpg",
  "lookman": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Ademola_Lookman_%282019%29_%28cropped%29.jpg/500px-Ademola_Lookman_%282019%29_%28cropped%29.jpg",
  "luis-diaz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/FC_RB_Salzburg_gegen_FC_Bayern_M%C3%BCnchen_%282026-01-06_Testspiel%29_40_%28Luiz_D%C3%ADaz%29.jpg/500px-FC_RB_Salzburg_gegen_FC_Bayern_M%C3%BCnchen_%282026-01-06_Testspiel%29_40_%28Luiz_D%C3%ADaz%29.jpg",
  "lunin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Andriy_Lunin%2C_Real_Madrid%2C_2022.jpg/500px-Andriy_Lunin%2C_Real_Madrid%2C_2022.jpg",
  "maaloul": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Ali_Ma%C3%A2loul.jpg/500px-Ali_Ma%C3%A2loul.jpg",
  "mac-allister": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg/500px-Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg",
  "maddison": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/James_Maddison_pre-match_training_%28cropped%29.jpg/500px-James_Maddison_pre-match_training_%28cropped%29.jpg",
  "mahmoud-al-mardi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Asian_Nations_Cup_-_Jordan_and_South_Korea_%2867%29_%28cropped3%29.jpg/500px-Asian_Nations_Cup_-_Jordan_and_South_Korea_%2867%29_%28cropped3%29.jpg",
  "mahrez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Mahrez_2021.jpg/500px-Mahrez_2021.jpg",
  "maignan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Mike_Maignan_France_v_Norway_26_June_26-132_%28cropped%29.jpg/500px-Mike_Maignan_France_v_Norway_26_June_26-132_%28cropped%29.jpg",
  "maignan-bounou-carnesecchi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Norway_Italy_-_June_2025_A_19_%28cropped%29.jpg/500px-Norway_Italy_-_June_2025_A_19_%28cropped%29.jpg",
  "majed-abdullah": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Majed_Abdullah_during_his_playing_days.jpg/500px-Majed_Abdullah_during_his_playing_days.jpg",
  "malcom": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Malcom_in_2021.jpg/500px-Malcom_in_2021.jpg",
  "maldini": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/500px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg",
  "mamardashvili": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Liverpool_Players_04012026_%285%29_-_Mamardashvili.jpg/500px-Liverpool_Players_04012026_%285%29_-_Mamardashvili.jpg",
  "mane": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg/500px-Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg",
  "marcelo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Marcelo_Vieira_in_2022.jpg/500px-Marcelo_Vieira_in_2022.jpg",
  "marcus-thuram": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Marcus_Thuram_France_v_Senegal_16_June_2026-261_%28cropped%29.jpg/500px-Marcus_Thuram_France_v_Senegal_16_June_2026-261_%28cropped%29.jpg",
  "marmoush": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Omar_Marmoush_Argentina_v_Egypt_7_July_2026-018.jpg/500px-Omar_Marmoush_Argentina_v_Egypt_7_July_2026-018.jpg",
  "marouane-attia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Marwan_Attia_Argentina_v_Egypt_7_July_2026-247.jpg/500px-Marwan_Attia_Argentina_v_Egypt_7_July_2026-247.jpg",
  "marquinhos": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg/500px-Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg",
  "martinelli": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Gabriel_Martinelli_Brazil_V_Morocco_13_June_2026-144.jpg/500px-Gabriel_Martinelli_Brazil_V_Morocco_13_June_2026-144.jpg",
  "mazraoui": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Noussair_Mazraoui_France_v_Morocco_9_July_2026-125_%28cropped%29.jpg/500px-Noussair_Mazraoui_France_v_Morocco_9_July_2026-125_%28cropped%29.jpg",
  "mbappe": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg",
  "mendes-tah": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Jonathan_Tah_Ecuador_v_Germany_25_June_2026-116.jpg/500px-Jonathan_Tah_Ecuador_v_Germany_25_June_2026-116.jpg",
  "mendy-edouard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Edouard_Mendy_France_v_Senegal_16_June_2026-375_%28cropped%29.jpg/500px-Edouard_Mendy_France_v_Senegal_16_June_2026-375_%28cropped%29.jpg",
  "meriah": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Yassine_Meriah.jpg/500px-Yassine_Meriah.jpg",
  "milinkovic-savic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Milinkovi%C4%87-Savi%C4%87_2018.jpg/500px-Milinkovi%C4%87-Savi%C4%87_2018.jpg",
  "militao": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Eder_Militao_2021.jpg/500px-Eder_Militao_2021.jpg",
  "mitoma": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Kaoru_Mitoma_2026.jpg/500px-Kaoru_Mitoma_2026.jpg",
  "mitrovic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Aleksandar_Mitrovi%C4%87_2018_%28cropped%29.jpg/500px-Aleksandar_Mitrovi%C4%87_2018_%28cropped%29.jpg",
  "modric": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg",
  "mohamed-hany": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Mohamed_Hany_%28cropped%29.jpg/500px-Mohamed_Hany_%28cropped%29.jpg",
  "mohammed-noor": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Mohammed_Noor_In_the_Saudi_national_team_training.jpg/500px-Mohammed_Noor_In_the_Saudi_national_team_training.jpg",
  "musiala": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Jamal_Musiala_Ecuador_v_Germany_25_June_2026-174_%28cropped%29.jpg/500px-Jamal_Musiala_Ecuador_v_Germany_25_June_2026-174_%28cropped%29.jpg",
  "nacho": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Nacho_Fern%C3%A1ndez_-_Ofrenda_de_la_Liga_y_la_Champions-56-L.Mill%C3%A1n_%2852109788795%29_%28cropped%29.jpg/500px-Nacho_Fern%C3%A1ndez_-_Ofrenda_de_la_Liga_y_la_Champions-56-L.Mill%C3%A1n_%2852109788795%29_%28cropped%29.jpg",
  "nesta": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Alessandro_Nesta_as_Miami_FC_Manager.jpg/500px-Alessandro_Nesta_as_Miami_FC_Manager.jpg",
  "neuer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg/500px-Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg",
  "neymar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg",
  "nico-williams": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Nico_Williams_Argentina_v_Spain_19_July_2026-196_%28cropped%29.jpg/500px-Nico_Williams_Argentina_v_Spain_19_July_2026-196_%28cropped%29.jpg",
  "nizar-al-rashdan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Asian_Nations_Cup_-_Jordan_and_South_Korea_%2874%29_%28cropped%29.jpg/500px-Asian_Nations_Cup_-_Jordan_and_South_Korea_%2874%29_%28cropped%29.jpg",
  "noor-al-rawabdeh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Noor_Al-Rawabdeh.png/500px-Noor_Al-Rawabdeh.png",
  "nuno-mendes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Nuno_Mendes_Croatia_v_Portugal_2_July_2026-135_%28cropped%29.jpg/500px-Nuno_Mendes_Croatia_v_Portugal_2_July_2026-135_%28cropped%29.jpg",
  "oblak": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Jan_Oblak_2019.jpg/500px-Jan_Oblak_2019.jpg",
  "odegaard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Martin_Odegaard_France_v_Norway_26_June_26-014.jpg/500px-Martin_Odegaard_France_v_Norway_26_June_26-014.jpg",
  "onana": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Andr%C3%A9_Onana.jpg/500px-Andr%C3%A9_Onana.jpg",
  "openda": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Lo%C3%AFs_Openda_USMNT_v_Belgium_Mar_28_2026-19_%28cropped%29.jpg/500px-Lo%C3%AFs_Openda_USMNT_v_Belgium_Mar_28_2026-19_%28cropped%29.jpg",
  "osimhen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Victor-osimhen-nigeria-2024-3-4.jpg/500px-Victor-osimhen-nigeria-2024-3-4.jpg",
  "otavio": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Otavio_2023_%28cropped%29.jpg/500px-Otavio_2023_%28cropped%29.jpg",
  "ounahi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Azzedine_Ounahi_Brazil_V_Morocco_13_June_2026-159_%28cropped%29.jpg/500px-Azzedine_Ounahi_Brazil_V_Morocco_13_June_2026-159_%28cropped%29.jpg",
  "ozil": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/500px-Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg",
  "palacios": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Exequiel_Palacios_Argentina_v_Spain_19_July_2026-022.jpg/500px-Exequiel_Palacios_Argentina_v_Spain_19_July_2026-022.jpg",
  "palmer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Cole_Palmer_2025_FIFA_Club_World_Cup_Final.jpg/500px-Cole_Palmer_2025_FIFA_Club_World_Cup_Final.jpg",
  "pau-torres": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Pau_Torres_April_2026_%28cropped%29.jpg/500px-Pau_Torres_April_2026_%28cropped%29.jpg",
  "pavard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Benjamin_Pavard_20180709.jpg/500px-Benjamin_Pavard_20180709.jpg",
  "pedri": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Pedri_France_v_Spain_7.24.26-245.jpg/500px-Pedri_France_v_Spain_7.24.26-245.jpg",
  "pellegrini": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/FC_Salzburg_gegen_AS_Roma_Pellegrini.jpg/500px-FC_Salzburg_gegen_AS_Roma_Pellegrini.jpg",
  "pickford": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Jordan_Pickford_England_v_Ghana_23_June_2026-316_%28cropped%29.jpg/500px-Jordan_Pickford_England_v_Ghana_23_June_2026-316_%28cropped%29.jpg",
  "pirlo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg/500px-20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg",
  "prodl-bastoni-dante": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Dante_asse_ogcn_2425.png/500px-Dante_asse_ogcn_2425.png",
  "pulisic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Christian_Pulisic_USMNT_v_Belgium_Mar_28_2026-73_%28cropped%29.jpg/500px-Christian_Pulisic_USMNT_v_Belgium_Mar_28_2026-73_%28cropped%29.jpg",
  "puyol": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/500px-Premios_Goya_2020_-_Carles_Pujol.jpg",
  "rabah-madjer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Rabah_Madjer%2C_May_2018.png/500px-Rabah_Madjer%2C_May_2018.png",
  "rafael-leao": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rafael_Leao_Croatia_v_Portugal_2_July_2026-187_%28cropped%29.jpg/500px-Rafael_Leao_Croatia_v_Portugal_2_July_2026-187_%28cropped%29.jpg",
  "rahimi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Soufiane_Rahimi_France_v_Morocco_9_July_2026-205.jpg/500px-Soufiane_Rahimi_France_v_Morocco_9_July_2026-205.jpg",
  "rajaei-ayed": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Sepahan_and_Al-Hussein_Jordan_football_teams_meet_2_%282025%29_esfahanzibaonline.ir_%28cropped2%29.jpg/500px-Sepahan_and_Al-Hussein_Jordan_football_teams_meet_2_%282025%29_esfahanzibaonline.ir_%28cropped2%29.jpg",
  "rajkovic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Predrag_Rajkovi%C4%87_2018.jpg/500px-Predrag_Rajkovi%C4%87_2018.jpg",
  "raphinha": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Raphinha_Brazil_V_Morocco_13_June_2026-133_%28cropped%29.jpg/500px-Raphinha_Brazil_V_Morocco_13_June_2026-133_%28cropped%29.jpg",
  "rashford": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Marcus_Rashford_England_v_Ghana_23_June_2026-073.jpg/500px-Marcus_Rashford_England_v_Ghana_23_June_2026-073.jpg",
  "reijnders": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Manchester_City_2025_06_26_Juventus_%28cropped_to_Reijniders%29.jpg/500px-Manchester_City_2025_06_26_Juventus_%28cropped_to_Reijniders%29.jpg",
  "renan-lodi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/ATL-Madrid-Lokomotiv001-Lodi.jpg/500px-ATL-Madrid-Lokomotiv001-Lodi.jpg",
  "ribery": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Franck_Ribery_2019_%28cropped%29.jpg/500px-Franck_Ribery_2019_%28cropped%29.jpg",
  "rice": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Declan_Rice_England_v_Ghana_23_June_2026-150.jpg/500px-Declan_Rice_England_v_Ghana_23_June_2026-150.jpg",
  "robben": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg/500px-2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg",
  "roberto-carlos": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/500px-LS3_1288_%2853332367864%29_%28cropped%29.jpg",
  "robertson": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Andy_Robertson_Scotland_v_Bolivia_6_June_2026-43.jpg/500px-Andy_Robertson_Scotland_v_Bolivia_6_June_2026-43.jpg",
  "rodri": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg/500px-Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg",
  "rodrygo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Rodrygo_2023_%28cropped%29.jpg/500px-Rodrygo_2023_%28cropped%29.jpg",
  "romero": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Cristian_Romero_Argentina_v_Egypt_7_July_2026-108.jpg/500px-Cristian_Romero_Argentina_v_Egypt_7_July_2026-108.jpg",
  "ronaldinho": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg",
  "ronaldo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg",
  "ronaldo-r9": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg",
  "rooney": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg/500px-Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg",
  "ruben-dias": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ruben_Dias_Croatia_v_Portugal_2_July_2026-228_%28cropped%29.jpg/500px-Ruben_Dias_Croatia_v_Portugal_2_July_2026-228_%28cropped%29.jpg",
  "ruben-neves": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Ruben_Neves_Croatia_v_Portugal_2_July_2026-005.jpg/500px-Ruben_Neves_Croatia_v_Portugal_2_July_2026-005.jpg",
  "rudiger": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Antonio_Rudiger_Ecuador_v_Germany_25_June_2026-002.jpg/500px-Antonio_Rudiger_Ecuador_v_Germany_25_June_2026-002.jpg",
  "sabitzer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Marcel_Sabitzer_2020_%28cropped%29.jpg/500px-Marcel_Sabitzer_2020_%28cropped%29.jpg",
  "saiss": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/RomainSaiss.jpg/500px-RomainSaiss.jpg",
  "saka": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Bukayo_Saka_England_v_Ghana_23_June_2026-057_%28cropped%29.jpg/500px-Bukayo_Saka_England_v_Ghana_23_June_2026-057_%28cropped%29.jpg",
  "salah": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg",
  "salem-al-dawsari": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Salem_Al-Dawsari_%28Saudi_Arabia_v_Uruguay%2C_June_2026%29_%28cropped%29.jpg/500px-Salem_Al-Dawsari_%28Saudi_Arabia_v_Uruguay%2C_June_2026%29_%28cropped%29.jpg",
  "saliba": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/William_Saliba_France_v_Paraguay_4_July_2026-183.jpg/500px-William_Saliba_France_v_Paraguay_4_July_2026-183.jpg",
  "sami-al-jaber": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Sami09.JPG/500px-Sami09.JPG",
  "sane": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Leroy_Sane_Ecuador_v_Germany_25_June_2026-119_%28cropped%29.jpg/500px-Leroy_Sane_Ecuador_v_Germany_25_June_2026-119_%28cropped%29.jpg",
  "saud-abdulhamid": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Saudi_Arabia_v_Oman_%282%29_%28cropped%29.jpg/500px-Saudi_Arabia_v_Oman_%282%29_%28cropped%29.jpg",
  "savanier": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Savanier_asse_mhsc_2425.png/500px-Savanier_asse_mhsc_2425.png",
  "schlotterbeck": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93069.jpg/500px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93069.jpg",
  "sharara": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Mohammad_Abu_Zrayq.jpg/500px-Mohammad_Abu_Zrayq.jpg",
  "shikabala": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Shikabala_%282021%29.jpg/500px-Shikabala_%282021%29.jpg",
  "simakan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/2022_Mohamed_Simakan.jpg/500px-2022_Mohamed_Simakan.jpg",
  "son": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg/500px-Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg",
  "sorloth": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Alexander_Sorloth_France_v_Norway_26_June_26-048.jpg/500px-Alexander_Sorloth_France_v_Norway_26_June_26-048.jpg",
  "stones": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/John_Stones_England_v_Ghana_23_June_2026-038.jpg/500px-John_Stones_England_v_Ghana_23_June_2026-038.jpg",
  "szoboszlai": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Dominik_Szoboszlai_04012026_%281%29.jpg/500px-Dominik_Szoboszlai_04012026_%281%29.jpg",
  "talisca": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Talisca_94_Fenerbah%C3%A7e_20260805_%288%29_%28cropped%29.JPG/500px-Talisca_94_Fenerbah%C3%A7e_20260805_%288%29_%28cropped%29.JPG",
  "tchouameni": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Aurelien_Tchouameni_France_v_Senegal_16_June_2026-447_%28cropped%29.jpg/500px-Aurelien_Tchouameni_France_v_Senegal_16_June_2026-447_%28cropped%29.jpg",
  "ter-stegen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Marc-Andre_Ter_Stegen_ACCI_FCBARCELONA_Turisme_Catalunya_gira_pretemporada_CATPRESS.jpg/500px-Marc-Andre_Ter_Stegen_ACCI_FCBARCELONA_Turisme_Catalunya_gira_pretemporada_CATPRESS.jpg",
  "terry": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/John_Terry_at_pro-am_Wentworth_golf_course_September_2023_%28cropped%29.jpg/500px-John_Terry_at_pro-am_Wentworth_golf_course_September_2023_%28cropped%29.jpg",
  "theo-hernandez": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Theo_Hernandez_France_v_Sweden_6.30.26-245.jpg/500px-Theo_Hernandez_France_v_Sweden_6.30.26-245.jpg",
  "tomori": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/FC_Salzburg_vs._AC_Mailand_%28UEFA_Championsleague_2022-09-06%29_42.jpg/500px-FC_Salzburg_vs._AC_Mailand_%28UEFA_Championsleague_2022-09-06%29_42.jpg",
  "totti": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/KL-2018_%284%29.jpg/500px-KL-2018_%284%29.jpg",
  "unai-simon": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Unai_Simon_Argentina_v_Spain_19_July_2026-078_%28cropped%29.jpg/500px-Unai_Simon_Argentina_v_Spain_19_July_2026-078_%28cropped%29.jpg",
  "upamecano": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Dayot_Upamecano_France_v_Senegal_16_June_2026-402_%28cropped%29.jpg/500px-Dayot_Upamecano_France_v_Senegal_16_June_2026-402_%28cropped%29.jpg",
  "valverde": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Federico_Valverde_2021_%28cropped%29.jpg/500px-Federico_Valverde_2021_%28cropped%29.jpg",
  "van-de-ven": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Micky_Van_De_Ven_pre-match_training_%28cropped%29.jpg/500px-Micky_Van_De_Ven_pre-match_training_%28cropped%29.jpg",
  "van-der-sar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Van_der_Sar.png/500px-Van_der_Sar.png",
  "van-dijk": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/20160604_AUT_NED_8876_%28cropped%29.jpg/500px-20160604_AUT_NED_8876_%28cropped%29.jpg",
  "vieira": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Patrick_Vieira_NYCFC_%28cropped%29.JPG/500px-Patrick_Vieira_NYCFC_%28cropped%29.JPG",
  "vinicius": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg/500px-Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg",
  "vitinha": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Vitinha_Croatia_v_Portugal_2_July_2026-183.jpg/500px-Vitinha_Croatia_v_Portugal_2_July_2026-183.jpg",
  "vlahovic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Du%C5%A1an_Vlahovi%C4%87_20261002_%281%29_%28cropped%29.JPG/500px-Du%C5%A1an_Vlahovi%C4%87_20261002_%281%29_%28cropped%29.JPG",
  "wael-gomaa": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Wael_Gomaa.jpg/500px-Wael_Gomaa.jpg",
  "watkins": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Ollie_Watkins_England_v_Ghana_23_June_2026-035.jpg/500px-Ollie_Watkins_England_v_Ghana_23_June_2026-035.jpg",
  "wijnaldum": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/20160604_AUT_NED_8884_%28cropped%29.jpg/500px-20160604_AUT_NED_8884_%28cropped%29.jpg",
  "wirtz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg/500px-Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg",
  "xabi-alonso": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg/500px-Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg",
  "xavi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg/500px-Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg",
  "xhaka": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Granit_Xhaka_%28cropped%29.jpg/500px-Granit_Xhaka_%28cropped%29.jpg",
  "yamal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Lamine_Yamal_France_v_Spain_7.24.26-142.jpg/500px-Lamine_Yamal_France_v_Spain_7.24.26-142.jpg",
  "yann-sommer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/FC_Salzburg_gegen_Inter_Mailand_%28Testspiel_2023-08-09%29_69.jpg/500px-FC_Salzburg_gegen_Inter_Mailand_%28Testspiel_2023-08-09%29_69.jpg",
  "yasser-al-qahtani": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Yasser_Al-Qahtani_2010.jpg/500px-Yasser_Al-Qahtani_2010.jpg",
  "yaya-toure": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Yaya_Tour%C3%A9_%28cropped%29.jpg/500px-Yaya_Tour%C3%A9_%28cropped%29.jpg",
  "yazan-al-arab": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/260905_FC_%EC%84%9C%EC%9A%B8_vs_%EC%9D%B8%EC%B2%9C_%28Yazan_Al-Arab%29.jpg/500px-260905_FC_%EC%84%9C%EC%9A%B8_vs_%EC%9D%B8%EC%B2%9C_%28Yazan_Al-Arab%29.jpg",
  "yazan-al-naimat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Yazan_Al-Naimat_2.jpg/500px-Yazan_Al-Naimat_2.jpg",
  "younis-mahmoud": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Younis_Mahmoud_2012_2.jpg/500px-Younis_Mahmoud_2012_2.jpg",
  "zaire-emery": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Warren_Zaire-Emery_France_v_Senegal_16_June_2026-279.jpg/500px-Warren_Zaire-Emery_France_v_Senegal_16_June_2026-279.jpg",
  "zanetti": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Metalist-Inter_%282%29.jpg/500px-Metalist-Inter_%282%29.jpg",
  "zidane": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg/500px-Zinedine_Zidane_by_Tasnim_03.jpg",
  "zielinski": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Piotr_Zielinski_2018_%28cropped%29.jpg/500px-Piotr_Zielinski_2018_%28cropped%29.jpg",
  "zizo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/A.Zizo.jpg/500px-A.Zizo.jpg",
  "zniti": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Anas_Zniti_avec_l%27%C3%A9quipe_nationale_2014.jpg/500px-Anas_Zniti_avec_l%27%C3%A9quipe_nationale_2014.jpg"
};

// src/data/players.ts
var RETIRED_IDS = /* @__PURE__ */ new Set(["amer-shafi", "hassan-abdel-fattah"]);
var EASY_STAR_IDS = /* @__PURE__ */ new Set([
  // World Superstars
  "courtois",
  "alisson",
  "ederson",
  "donnarumma",
  "ter-stegen",
  "neuer",
  "emiliano-martinez",
  "oblak",
  "maignan",
  "van-dijk",
  "ruben-dias",
  "saliba",
  "rudiger",
  "hakimi",
  "alexander-arnold",
  "carvajal",
  "theo-hernandez",
  "alphonso-davies",
  "kounde",
  "araujo",
  "militao",
  "marquinhos",
  "alaba",
  "kyle-walker",
  "cancelo",
  "koulibaly",
  "laporte",
  "bellingham",
  "rodri",
  "de-bruyne",
  "valverde",
  "odegaard",
  "pedri",
  "musiala",
  "wirtz",
  "modric",
  "rice",
  "bruno-fernandes",
  "bernardo-silva",
  "palmer",
  "foden",
  "camavinga",
  "tchouameni",
  "kimmich",
  "de-jong",
  "kante",
  "milinkovic-savic",
  "ruben-neves",
  "salem-al-dawsari",
  "gavi",
  "casemiro",
  "brahim-diaz",
  "mbappe",
  "haaland",
  "vinicius",
  "salah",
  "yamal",
  "kane",
  "lewandowski",
  "saka",
  "lautaro",
  "griezmann",
  "raphinha",
  "rodrygo",
  "rafael-leao",
  "son",
  "dembele",
  "nico-williams",
  "osimhen",
  "marmoush",
  "ronaldo",
  "benzema",
  "mahrez",
  "mane",
  "neymar",
  "mitrovic",
  "firmino",
  "dybala",
  // Big Arab & Jordanian Names Everyone Knows
  "bounou",
  "mendy-edouard",
  "el-shenawy",
  "maaloul",
  "abdelmonem",
  "emam-ashour",
  "zizo",
  "shikabala",
  "afsha",
  "akram-afif",
  "rahimi",
  "al-taamari",
  "yazan-al-naimat",
  "yazan-al-arab",
  "abu-laila",
  "amer-shafi",
  "hassan-abdel-fattah"
]);
var HARD_IDS = /* @__PURE__ */ new Set([
  "chevalier",
  "lunin",
  "mamardashvili",
  "david-raya",
  "unai-simon",
  "calafiori",
  "van-de-ven",
  "schlotterbeck",
  "mendes-tah",
  "aguerd",
  "cubarsi",
  "joao-neves",
  "zaire-emery",
  "reijnders",
  "gravenberch",
  "fabian-ruiz",
  "ounahi",
  "openda",
  "guirassy",
  "kubot",
  "dovbyk",
  "sorloth",
  "jonathan-david",
  "barcola",
  "sasse",
  "jabrane",
  "marouane-attia",
  "kodjo-laba",
  "al-fakhouri",
  "noor-bani-atia",
  "tareq-khattab",
  "salem-al-ajalin",
  "rajaei-ayed",
  "saleh-rateb",
  "ibrahim-sadeh",
  "rezq-bani-hani",
  "casteels",
  "simakan",
  "gabri-veiga",
  "al-buraikan"
]);
function inferDifficulty(p) {
  if (p.difficulty) return p.difficulty;
  if (EASY_STAR_IDS.has(p.id)) return "easy";
  if (HARD_IDS.has(p.id)) return "hard";
  if (p.rating >= 86) return "easy";
  if (p.rating <= 79 && p.tier === "alt") return "hard";
  return "medium";
}
var combinedRaw = [
  ...EUROPE_GK_DEF,
  ...EUROPE_MID_FWD,
  ...ARAB_SAUDI_JORDAN,
  ...LEGENDS_AND_HARD_PLAYERS
];
var seenIds = /* @__PURE__ */ new Set();
var ALL_PLAYERS = combinedRaw.filter((p) => {
  if (seenIds.has(p.id)) return false;
  seenIds.add(p.id);
  return true;
}).map((p) => ({
  ...p,
  difficulty: inferDifficulty(p),
  retired: p.retired ?? RETIRED_IDS.has(p.id),
  verifiedPhoto: VERIFIED_PLAYER_PHOTOS[p.id]
}));
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function matchesLeagueFilter(p, filters) {
  const active = filters.length > 0 ? filters : ["top5", "arab"];
  const isArab = p.leagueGroup === "saudi" || p.leagueGroup === "arab" || p.leagueGroup === "jordan";
  if (isArab) return active.includes("arab");
  return active.includes("top5");
}
function matchesDifficulty(p, difficulty) {
  if (difficulty === "easy") return p.difficulty === "easy";
  if (difficulty === "medium") return p.difficulty === "easy" || p.difficulty === "medium";
  return true;
}
function filterPlayers(selectedLeagues, difficulty, includeRetired) {
  return ALL_PLAYERS.filter(
    (p) => Boolean(p.verifiedPhoto) && matchesLeagueFilter(p, selectedLeagues) && matchesDifficulty(p, difficulty) && (includeRetired || !p.retired)
  );
}
function hasEnoughPerPosition(list, countsNeeded) {
  return Object.entries(countsNeeded).every(
    ([pos, req]) => list.filter((p) => p.position === pos).length >= req
  );
}
function buildRoundPlans(slots, selectedLeagues, difficulty, includeRetired, usedPlayerIds) {
  const countsNeeded = {};
  for (const s of slots) {
    countsNeeded[s.position] = (countsNeeded[s.position] || 0) + 2;
  }
  let expansionReasonAr = null;
  let pool = filterPlayers(selectedLeagues, difficulty, includeRetired);
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter(
      (p) => Boolean(p.verifiedPhoto) && matchesLeagueFilter(p, selectedLeagues) && (includeRetired || !p.retired)
    );
    expansionReasonAr = "\u062A\u0645 \u062A\u0648\u0633\u064A\u0639 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0635\u0639\u0648\u0628\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0644\u062A\u063A\u0637\u064A\u0629 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0631\u0627\u0643\u0632.";
  }
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter(
      (p) => Boolean(p.verifiedPhoto) && (includeRetired || !p.retired)
    );
    expansionReasonAr = "\u062A\u0645 \u062A\u0648\u0633\u064A\u0639 \u0627\u0644\u062F\u0648\u0631\u064A\u0627\u062A \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0644\u062A\u063A\u0637\u064A\u0629 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0631\u0627\u0643\u0632 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629.";
  }
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter((p) => Boolean(p.verifiedPhoto));
    expansionReasonAr = "\u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u062C\u0645\u064A\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0645\u062A\u0627\u062D\u064A\u0646 \u0644\u062A\u063A\u0637\u064A\u0629 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0631\u0627\u0643\u0632.";
  }
  const recycledPositions = [];
  const effectiveUsed = new Set(usedPlayerIds);
  for (const [pos, req] of Object.entries(countsNeeded)) {
    const unusedInPos = pool.filter((p) => p.position === pos && !effectiveUsed.has(p.id));
    if (unusedInPos.length < req) {
      recycledPositions.push(pos);
      for (const p of pool) {
        if (p.position === pos) effectiveUsed.delete(p.id);
      }
    }
  }
  const chosenThisMatch = /* @__PURE__ */ new Set();
  const plans = [];
  for (const slot of slots) {
    const pickFrom = (source, predicate) => {
      const list = source.filter(
        (p) => p.position === slot.position && !chosenThisMatch.has(p.id) && predicate(p)
      );
      if (list.length === 0) return null;
      return shuffle(list)[0];
    };
    const pickWeightedAuction = (preferUnused) => {
      const unusedOk = (p) => !preferUnused || !effectiveUsed.has(p.id);
      if (difficulty === "hard") {
        const roll = Math.random();
        const target = roll < 0.5 ? "hard" : roll < 0.8 ? "medium" : "easy";
        return pickFrom(pool, (p) => unusedOk(p) && p.difficulty === target) || pickFrom(pool, (p) => unusedOk(p) && p.difficulty === "hard") || pickFrom(pool, (p) => unusedOk(p) && p.difficulty === "medium") || pickFrom(pool, (p) => unusedOk(p)) || pickFrom(pool, () => true);
      }
      if (difficulty === "medium") {
        const wantMedium = Math.random() < 0.55;
        const primaryDiff = wantMedium ? "medium" : "easy";
        return pickFrom(pool, (p) => unusedOk(p) && p.difficulty === primaryDiff && p.tier === "star") || pickFrom(pool, (p) => unusedOk(p) && p.difficulty === primaryDiff) || pickFrom(pool, (p) => unusedOk(p) && p.tier === "star") || pickFrom(pool, (p) => unusedOk(p)) || pickFrom(pool, () => true);
      }
      return pickFrom(pool, (p) => unusedOk(p) && p.tier === "star") || pickFrom(pool, (p) => unusedOk(p)) || pickFrom(pool, () => true);
    };
    let auctionPlayer = pickWeightedAuction(true) || pickWeightedAuction(false) || pool.find((p) => p.position === slot.position && !chosenThisMatch.has(p.id));
    if (!auctionPlayer) {
      throw new Error(`No verified player available for position ${slot.position}`);
    }
    chosenThisMatch.add(auctionPlayer.id);
    const isFairGap = (p) => {
      const gap = auctionPlayer.rating - p.rating;
      return gap >= 3 && gap <= 10;
    };
    let altPlayer = pickFrom(pool, (p) => !effectiveUsed.has(p.id) && p.tier === "alt" && isFairGap(p)) || pickFrom(pool, (p) => !effectiveUsed.has(p.id) && isFairGap(p)) || pickFrom(pool, (p) => !effectiveUsed.has(p.id) && p.tier === "alt" && p.rating <= auctionPlayer.rating) || pickFrom(pool, (p) => !effectiveUsed.has(p.id) && p.rating < auctionPlayer.rating) || pickFrom(pool, (p) => !effectiveUsed.has(p.id)) || pickFrom(pool, (p) => p.tier === "alt" && p.rating <= auctionPlayer.rating) || pickFrom(pool, (p) => p.rating < auctionPlayer.rating) || pickFrom(pool, () => true);
    if (!altPlayer || altPlayer.id === auctionPlayer.id) {
      const verifiedSamePos = ALL_PLAYERS.filter(
        (p) => Boolean(p.verifiedPhoto) && p.position === slot.position && !chosenThisMatch.has(p.id)
      );
      altPlayer = shuffle(verifiedSamePos)[0];
    }
    if (!altPlayer || altPlayer.id === auctionPlayer.id) {
      throw new Error(`No distinct verified alternative available for position ${slot.position}`);
    }
    chosenThisMatch.add(altPlayer.id);
    if (altPlayer.rating > auctionPlayer.rating) {
      const tmp = auctionPlayer;
      auctionPlayer = altPlayer;
      altPlayer = tmp;
    }
    plans.push({ slot, auctionPlayer, altPlayer });
  }
  return {
    plans,
    recycledPositions,
    recycledPool: recycledPositions.length > 0,
    expansionReasonAr
  };
}

// src/types/game.ts
var FORMATIONS = {
  "5v5": {
    titleAr: "\u062E\u0645\u0627\u0633\u064A",
    shortAr: "\u062E\u0645\u0627\u0633\u064A",
    count: 5,
    defaultBudget: 100,
    slots: [
      { index: 0, position: "GK", labelAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0645\u0631\u0645\u0649", shortAr: "\u062D\u0627\u0631\u0633", x: 50, y: 86 },
      { index: 1, position: "DEF", labelAr: "\u0627\u0644\u0645\u062F\u0627\u0641\u0639", shortAr: "\u062F\u0641\u0627\u0639", x: 50, y: 65 },
      { index: 2, position: "MID", labelAr: "\u0648\u0633\u0637 \u0623\u064A\u0645\u0646", shortAr: "\u0648\u0633\u0637", x: 75, y: 44 },
      { index: 3, position: "MID", labelAr: "\u0648\u0633\u0637 \u0623\u064A\u0633\u0631", shortAr: "\u0648\u0633\u0637", x: 25, y: 44 },
      { index: 4, position: "FWD", labelAr: "\u0627\u0644\u0645\u0647\u0627\u062C\u0645", shortAr: "\u0647\u062C\u0648\u0645", x: 50, y: 19 }
    ]
  },
  "6v6": {
    titleAr: "\u0633\u062F\u0627\u0633\u064A",
    shortAr: "\u0633\u062F\u0627\u0633\u064A",
    count: 6,
    defaultBudget: 120,
    slots: [
      { index: 0, position: "GK", labelAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0645\u0631\u0645\u0649", shortAr: "\u062D\u0627\u0631\u0633", x: 50, y: 87 },
      { index: 1, position: "DEF", labelAr: "\u0645\u062F\u0627\u0641\u0639 \u0623\u064A\u0645\u0646", shortAr: "\u062F\u0641\u0627\u0639", x: 70, y: 67 },
      { index: 2, position: "DEF", labelAr: "\u0645\u062F\u0627\u0641\u0639 \u0623\u064A\u0633\u0631", shortAr: "\u062F\u0641\u0627\u0639", x: 30, y: 67 },
      { index: 3, position: "MID", labelAr: "\u0648\u0633\u0637 \u0623\u064A\u0645\u0646", shortAr: "\u0648\u0633\u0637", x: 74, y: 42 },
      { index: 4, position: "MID", labelAr: "\u0648\u0633\u0637 \u0623\u064A\u0633\u0631", shortAr: "\u0648\u0633\u0637", x: 26, y: 42 },
      { index: 5, position: "FWD", labelAr: "\u0631\u0623\u0633 \u0627\u0644\u062D\u0631\u0628\u0629", shortAr: "\u0647\u062C\u0648\u0645", x: 50, y: 17 }
    ]
  },
  "11v11": {
    titleAr: "11 \u0644\u0627\u0639\u0628",
    shortAr: "11 \u0644\u0627\u0639\u0628",
    count: 11,
    defaultBudget: 250,
    slots: [
      { index: 0, position: "GK", labelAr: "\u062D\u0627\u0631\u0633 \u0627\u0644\u0645\u0631\u0645\u0649", shortAr: "GK", x: 50, y: 90 },
      { index: 1, position: "DEF", labelAr: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0645\u0646", shortAr: "RB", x: 84, y: 70 },
      { index: 2, position: "DEF", labelAr: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 \u0623\u064A\u0645\u0646", shortAr: "CB", x: 61, y: 73 },
      { index: 3, position: "DEF", labelAr: "\u0642\u0644\u0628 \u062F\u0641\u0627\u0639 \u0623\u064A\u0633\u0631", shortAr: "CB", x: 39, y: 73 },
      { index: 4, position: "DEF", labelAr: "\u0638\u0647\u064A\u0631 \u0623\u064A\u0633\u0631", shortAr: "LB", x: 16, y: 70 },
      { index: 5, position: "MID", labelAr: "\u0648\u0633\u0637 \u0623\u064A\u0645\u0646", shortAr: "CM", x: 74, y: 47 },
      { index: 6, position: "MID", labelAr: "\u0648\u0633\u0637 \u0627\u0631\u062A\u0643\u0627\u0632", shortAr: "CDM", x: 50, y: 52 },
      { index: 7, position: "MID", labelAr: "\u0648\u0633\u0637 \u0623\u064A\u0633\u0631", shortAr: "CAM", x: 26, y: 47 },
      { index: 8, position: "FWD", labelAr: "\u062C\u0646\u0627\u062D \u0623\u064A\u0645\u0646", shortAr: "RW", x: 80, y: 24 },
      { index: 9, position: "FWD", labelAr: "\u0631\u0623\u0633 \u0627\u0644\u062D\u0631\u0628\u0629", shortAr: "ST", x: 50, y: 15 },
      { index: 10, position: "FWD", labelAr: "\u062C\u0646\u0627\u062D \u0623\u064A\u0633\u0631", shortAr: "LW", x: 20, y: 24 }
    ]
  }
};

// server/roomManager.ts
var ROOM_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var ROOM_CODE_LENGTH = 5;
var MAX_ACTIVE_ROOMS = 500;
var STALE_ROOM_MS = 30 * 60 * 1e3;
var OPENING_TIMER_MS = 12e3;
var RAISE_TIMER_MS = 1e4;
var FAST_RAISE_TIMER_MS = 7e3;
var FAST_RAISE_THRESHOLD = 6;
var ROUND_RESULT_AUTO_ADVANCE_MS = 15e3;
var DISCONNECT_GRACE_MS = 3e4;
var MIN_RESUME_MS = 2500;
var BID_RATE_LIMIT_MS = 180;
var REACTION_RATE_LIMIT_MS = 800;
var IP_WINDOW_MS = 6e4;
var MAX_CREATES_PER_IP = 8;
var MAX_JOINS_PER_IP = 20;
var VALID_FORMATS = /* @__PURE__ */ new Set(["5v5", "6v6", "11v11"]);
var VALID_DIFFICULTIES = /* @__PURE__ */ new Set(["easy", "medium", "hard"]);
var VALID_LEAGUES = /* @__PURE__ */ new Set(["top5", "arab"]);
var VALID_REACTIONS = /* @__PURE__ */ new Set([
  "fire",
  "shock",
  "money",
  "laugh",
  "clap",
  "hurry"
]);
function hashToken(token) {
  return crypto.createHash("sha256").update(token, "utf8").digest();
}
function tokensEqual(aHash, candidateToken) {
  const bHash = hashToken(candidateToken);
  if (aHash.length !== bHash.length) return false;
  return crypto.timingSafeEqual(aHash, bHash);
}
function generateRoomCode(existing) {
  for (let attempt = 0; attempt < 40; attempt++) {
    let code = "";
    for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
      code += ROOM_CODE_ALPHABET[crypto.randomInt(ROOM_CODE_ALPHABET.length)];
    }
    if (!existing.has(code)) return code;
  }
  return crypto.randomBytes(3).toString("hex").toUpperCase().slice(0, ROOM_CODE_LENGTH);
}
function generatePlayerToken() {
  return crypto.randomBytes(20).toString("base64url");
}
function sanitizeName(raw, fallback) {
  if (typeof raw !== "string") return fallback;
  const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 16);
  return cleaned || fallback;
}
function sanitizeRoomCode(raw) {
  if (typeof raw !== "string") return null;
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (cleaned.length !== ROOM_CODE_LENGTH) return null;
  return cleaned;
}
function sanitizeSettings(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  const format = obj.format;
  const difficulty = obj.difficulty;
  if (!VALID_FORMATS.has(format) || !VALID_DIFFICULTIES.has(difficulty)) return null;
  const includeRetired = Boolean(obj.includeRetired);
  const rawBudget = Number(obj.initialBudget);
  const initialBudget = Number.isFinite(rawBudget) && Number.isInteger(rawBudget) ? Math.max(40, Math.min(500, rawBudget)) : FORMATIONS[format].defaultBudget;
  const rawLeagues = Array.isArray(obj.selectedLeagues) ? obj.selectedLeagues : [];
  const selectedLeagues = Array.from(
    new Set(rawLeagues.filter((x) => VALID_LEAGUES.has(x)))
  );
  if (selectedLeagues.length === 0) selectedLeagues.push("top5", "arab");
  return {
    format,
    difficulty,
    includeRetired,
    initialBudget,
    selectedLeagues
  };
}
function safeSend(ws, payload) {
  if (!ws || ws.readyState !== 1) return;
  try {
    ws.send(JSON.stringify(payload));
  } catch {
  }
}
var RoomManager = class {
  constructor() {
    this.rooms = /* @__PURE__ */ new Map();
    this.socketBindings = /* @__PURE__ */ new WeakMap();
    this.ipCreates = /* @__PURE__ */ new Map();
    this.ipJoins = /* @__PURE__ */ new Map();
    this.cleanupInterval = setInterval(() => this.cleanupStaleRooms(), 6e4);
    this.cleanupInterval.unref?.();
  }
  dispose() {
    clearInterval(this.cleanupInterval);
    for (const room of this.rooms.values()) {
      this.clearRoomTimer(room);
    }
    this.rooms.clear();
    this.ipCreates.clear();
    this.ipJoins.clear();
  }
  getRoomCount() {
    return this.rooms.size;
  }
  checkIpQuota(map, ip, max) {
    if (!ip || ip === "unknown") return true;
    const now = Date.now();
    const list = (map.get(ip) || []).filter((ts) => now - ts < IP_WINDOW_MS);
    if (list.length >= max) {
      map.set(ip, list);
      return false;
    }
    list.push(now);
    map.set(ip, list);
    return true;
  }
  handleDisconnect(ws) {
    const binding = this.socketBindings.get(ws);
    if (!binding) return;
    this.socketBindings.delete(ws);
    const room = this.rooms.get(binding.roomCode);
    if (!room) return;
    const seatObj = room.seats[binding.seat];
    if (!seatObj || seatObj.ws !== ws) return;
    seatObj.ws = null;
    seatObj.connected = false;
    const now = Date.now();
    room.lastActivityAt = now;
    if (room.phase === "BIDDING" && room.bidding && room.pausedEndsAt === null) {
      const remaining = Math.max(MIN_RESUME_MS, room.bidding.turnEndsAt - now);
      room.bidding.pausedRemainingMs = remaining;
      room.pausedEndsAt = now + DISCONNECT_GRACE_MS;
      room.pauseReasonAr = `\u0627\u0646\u0642\u0637\u0639 \u0627\u062A\u0635\u0627\u0644 ${seatObj.name} \u2014 \u062A\u0648\u0642\u0641 \u0627\u0644\u0639\u062F\u0627\u062F \u0645\u0624\u0642\u062A\u0627\u064B`;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== "BIDDING") return;
        this.resumeAfterGraceTimeout(room);
      }, DISCONNECT_GRACE_MS);
    } else if (room.phase === "ROUND_RESULT" && room.nextRoundEndsAt !== null && room.pausedEndsAt === null) {
      const remaining = Math.max(MIN_RESUME_MS, room.nextRoundEndsAt - now);
      room.resultPausedRemainingMs = remaining;
      room.pausedEndsAt = now + DISCONNECT_GRACE_MS;
      room.pauseReasonAr = `\u0627\u0646\u0642\u0637\u0639 \u0627\u062A\u0635\u0627\u0644 ${seatObj.name} \u2014 \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0639\u0648\u062F\u062A\u0647`;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== "ROUND_RESULT") return;
        room.pausedEndsAt = null;
        room.pauseReasonAr = null;
        room.resultPausedRemainingMs = null;
        this.advanceFromRoundResult(room);
      }, DISCONNECT_GRACE_MS);
    }
    this.broadcastRoomState(room);
  }
  resumeAfterGraceTimeout(room) {
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    if (room.phase === "BIDDING" && room.bidding) {
      room.bidding.pausedRemainingMs = null;
      this.handleBiddingTimeout(room);
    }
  }
  maybeResumeOnReconnect(room) {
    if (!room.seats[0]?.connected || !room.seats[1]?.connected) return;
    if (room.pausedEndsAt === null) return;
    const now = Date.now();
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    if (room.phase === "BIDDING" && room.bidding) {
      const resumeMs = Math.max(MIN_RESUME_MS, room.bidding.pausedRemainingMs ?? RAISE_TIMER_MS);
      room.bidding.pausedRemainingMs = null;
      room.bidding.timerDurationMs = Math.max(room.bidding.timerDurationMs, resumeMs);
      room.bidding.turnEndsAt = now + resumeMs;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== "BIDDING") return;
        this.handleBiddingTimeout(room);
      }, resumeMs);
    } else if (room.phase === "ROUND_RESULT") {
      const resumeMs = Math.max(MIN_RESUME_MS, room.resultPausedRemainingMs ?? ROUND_RESULT_AUTO_ADVANCE_MS);
      room.resultPausedRemainingMs = null;
      room.nextRoundEndsAt = now + resumeMs;
      this.clearRoomTimer(room);
      const gen = ++room.timerGen;
      room.timerHandle = setTimeout(() => {
        if (room.timerGen !== gen || room.phase !== "ROUND_RESULT") return;
        this.advanceFromRoundResult(room);
      }, resumeMs);
    }
  }
  handleMessage(ws, rawMessage, clientIp = "unknown") {
    let parsed;
    try {
      parsed = JSON.parse(rawMessage);
    } catch {
      safeSend(ws, { type: "ERROR", code: "BAD_JSON", messageAr: "\u0635\u064A\u063A\u0629 \u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629." });
      return;
    }
    if (!parsed || typeof parsed !== "object") {
      safeSend(ws, { type: "ERROR", code: "BAD_MSG", messageAr: "\u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." });
      return;
    }
    const msg = parsed;
    switch (msg.type) {
      case "PING":
        safeSend(ws, { type: "PONG", serverNow: Date.now() });
        return;
      case "CREATE_ROOM":
        this.createRoom(ws, msg.name, msg.settings, clientIp);
        return;
      case "JOIN_ROOM":
        this.joinRoom(ws, msg.roomCode, msg.name, clientIp);
        return;
      case "RECONNECT":
        this.reconnectRoom(ws, msg.roomCode, msg.playerToken);
        return;
      case "START_MATCH":
        this.startMatch(ws);
        return;
      case "PLACE_BID":
        this.placeBid(ws, msg.amount);
        return;
      case "FOLD":
        this.foldRound(ws);
        return;
      case "READY_NEXT":
        this.markReadyNext(ws);
        return;
      case "REQUEST_REMATCH":
        this.requestRematch(ws);
        return;
      case "SEND_REACTION":
        this.sendReaction(ws, msg.code);
        return;
      case "LEAVE_ROOM":
        this.leaveRoom(ws);
        return;
      default:
        safeSend(ws, { type: "ERROR", code: "UNKNOWN_TYPE", messageAr: "\u0623\u0645\u0631 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641." });
    }
  }
  getBoundRoom(ws) {
    const binding = this.socketBindings.get(ws);
    if (!binding) {
      safeSend(ws, { type: "ERROR", code: "NOT_IN_ROOM", messageAr: "\u0644\u0633\u062A \u062F\u0627\u062E\u0644 \u0623\u064A \u063A\u0631\u0641\u0629 \u062D\u0627\u0644\u064A\u0627\u064B." });
      return null;
    }
    const room = this.rooms.get(binding.roomCode);
    if (!room) {
      safeSend(ws, { type: "ROOM_CLOSED", messageAr: "\u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u063A\u0631\u0641\u0629." });
      return null;
    }
    const seatObj = room.seats[binding.seat];
    if (!seatObj || seatObj.ws !== ws) {
      safeSend(ws, { type: "ERROR", code: "SEAT_MISMATCH", messageAr: "\u062A\u0645 \u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0627\u062A\u0635\u0627\u0644\u0643 \u0628\u0646\u0627\u0641\u0630\u0629 \u0623\u062E\u0631\u0649." });
      return null;
    }
    return { room, seat: binding.seat, seatObj };
  }
  detachPreviousBinding(ws) {
    const prev = this.socketBindings.get(ws);
    if (!prev) return;
    const prevRoom = this.rooms.get(prev.roomCode);
    if (prevRoom) {
      if (prevRoom.phase === "WAITING" && prev.seat === prevRoom.hostSeat) {
        this.clearRoomTimer(prevRoom);
        const other = prevRoom.seats[prev.seat === 0 ? 1 : 0];
        if (other?.ws) {
          this.socketBindings.delete(other.ws);
          safeSend(other.ws, {
            type: "ROOM_CLOSED",
            messageAr: "\u0623\u063A\u0644\u0642 \u0635\u0627\u062D\u0628 \u0627\u0644\u063A\u0631\u0641\u0629 \u0627\u0644\u063A\u0631\u0641\u0629."
          });
        }
        this.rooms.delete(prevRoom.code);
      } else {
        const seatObj = prevRoom.seats[prev.seat];
        if (seatObj && seatObj.ws === ws) {
          seatObj.ws = null;
          seatObj.connected = false;
          this.broadcastRoomState(prevRoom);
        }
      }
    }
    this.socketBindings.delete(ws);
  }
  createRoom(ws, rawName, rawSettings, clientIp) {
    if (!this.checkIpQuota(this.ipCreates, clientIp, MAX_CREATES_PER_IP)) {
      safeSend(ws, {
        type: "ERROR",
        code: "RATE_LIMITED",
        messageAr: "\u0623\u0646\u0634\u0623\u062A \u0639\u062F\u062F\u0627\u064B \u0643\u0628\u064A\u0631\u0627\u064B \u0645\u0646 \u0627\u0644\u063A\u0631\u0641\u060C \u0627\u0646\u062A\u0638\u0631 \u062F\u0642\u064A\u0642\u0629 \u0648\u062C\u0631\u0651\u0628 \u0645\u062C\u062F\u062F\u0627\u064B."
      });
      return;
    }
    if (this.rooms.size >= MAX_ACTIVE_ROOMS) {
      this.cleanupStaleRooms();
      if (this.rooms.size >= MAX_ACTIVE_ROOMS) {
        safeSend(ws, {
          type: "ERROR",
          code: "SERVER_FULL",
          messageAr: "\u0627\u0644\u062E\u0627\u062F\u0645 \u0645\u0632\u062F\u062D\u0645 \u062D\u0627\u0644\u064A\u0627\u064B\u060C \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u0642\u0644\u064A\u0644."
        });
        return;
      }
    }
    const settings = sanitizeSettings(rawSettings);
    if (!settings) {
      safeSend(ws, {
        type: "ERROR",
        code: "INVALID_SETTINGS",
        messageAr: "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u063A\u0631\u0641\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629."
      });
      return;
    }
    this.detachPreviousBinding(ws);
    const code = generateRoomCode(this.rooms);
    const playerToken = generatePlayerToken();
    const hostName = sanitizeName(rawName, "\u0627\u0644\u0644\u0627\u0639\u0628 1");
    const hostSeat = {
      seat: 0,
      name: hostName,
      tokenHash: hashToken(playerToken),
      ws,
      connected: true,
      budget: settings.initialBudget,
      initialBudget: settings.initialBudget,
      picks: [],
      readyNext: false,
      rematchReady: false,
      lastBidAt: 0,
      lastReactionAt: 0
    };
    const room = {
      code,
      hostSeat: 0,
      phase: "WAITING",
      settings,
      seats: [hostSeat, null],
      plans: [],
      roundIndex: 0,
      bidding: null,
      lastOutcome: null,
      nextRoundEndsAt: null,
      pausedEndsAt: null,
      pauseReasonAr: null,
      resultPausedRemainingMs: null,
      outcomes: [],
      poolNotice: null,
      usedIds: /* @__PURE__ */ new Set(),
      matchNumber: 0,
      timerHandle: null,
      timerGen: 0,
      lastActivityAt: Date.now()
    };
    this.rooms.set(code, room);
    this.socketBindings.set(ws, { roomCode: code, seat: 0 });
    safeSend(ws, {
      type: "ROOM_AUTH",
      roomCode: code,
      seat: 0,
      playerToken,
      snapshot: this.serializeRoom(room)
    });
  }
  joinRoom(ws, rawCode, rawName, clientIp) {
    if (!this.checkIpQuota(this.ipJoins, clientIp, MAX_JOINS_PER_IP)) {
      safeSend(ws, {
        type: "ERROR",
        code: "RATE_LIMITED",
        messageAr: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u062F\u062E\u0648\u0644 \u0643\u062B\u064A\u0631\u0629\u060C \u0627\u0646\u062A\u0638\u0631 \u062F\u0642\u064A\u0642\u0629 \u0648\u062C\u0631\u0651\u0628 \u0645\u062C\u062F\u062F\u0627\u064B."
      });
      return;
    }
    const code = sanitizeRoomCode(rawCode);
    if (!code) {
      safeSend(ws, {
        type: "ERROR",
        code: "INVALID_CODE",
        messageAr: "\u0631\u0645\u0632 \u0627\u0644\u063A\u0631\u0641\u0629 \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0643\u0648\u0646 \u0645\u0646 5 \u0623\u062D\u0631\u0641 \u0623\u0648 \u0623\u0631\u0642\u0627\u0645."
      });
      return;
    }
    const room = this.rooms.get(code);
    if (!room) {
      safeSend(ws, {
        type: "ERROR",
        code: "ROOM_NOT_FOUND",
        messageAr: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u063A\u0631\u0641\u0629 \u0628\u0647\u0630\u0627 \u0627\u0644\u0631\u0645\u0632."
      });
      return;
    }
    if (room.seats[0] && room.seats[1]) {
      safeSend(ws, {
        type: "ERROR",
        code: "ROOM_FULL",
        messageAr: "\u0647\u0630\u0647 \u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0645\u062A\u0644\u0626\u0629 \u0628\u0644\u0627\u0639\u0628\u064E\u064A\u0646 \u0628\u0627\u0644\u0641\u0639\u0644."
      });
      return;
    }
    if (room.phase !== "WAITING") {
      safeSend(ws, {
        type: "ERROR",
        code: "MATCH_STARTED",
        messageAr: "\u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0628\u062F\u0623\u062A \u0628\u0627\u0644\u0641\u0639\u0644 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u063A\u0631\u0641\u0629."
      });
      return;
    }
    this.detachPreviousBinding(ws);
    const openSeat = room.seats[0] === null ? 0 : 1;
    const playerToken = generatePlayerToken();
    const guestName = sanitizeName(rawName, openSeat === 0 ? "\u0627\u0644\u0644\u0627\u0639\u0628 1" : "\u0627\u0644\u0644\u0627\u0639\u0628 2");
    const seatObj = {
      seat: openSeat,
      name: guestName,
      tokenHash: hashToken(playerToken),
      ws,
      connected: true,
      budget: room.settings.initialBudget,
      initialBudget: room.settings.initialBudget,
      picks: [],
      readyNext: false,
      rematchReady: false,
      lastBidAt: 0,
      lastReactionAt: 0
    };
    room.seats[openSeat] = seatObj;
    room.lastActivityAt = Date.now();
    this.socketBindings.set(ws, { roomCode: code, seat: openSeat });
    safeSend(ws, {
      type: "ROOM_AUTH",
      roomCode: code,
      seat: openSeat,
      playerToken,
      snapshot: this.serializeRoom(room)
    });
    this.broadcastRoomState(room);
  }
  reconnectRoom(ws, rawCode, rawToken) {
    const code = sanitizeRoomCode(rawCode);
    if (!code || typeof rawToken !== "string" || rawToken.length < 16 || rawToken.length > 100) {
      safeSend(ws, {
        type: "ERROR",
        code: "INVALID_RECONNECT",
        messageAr: "\u0628\u064A\u0627\u0646\u0627\u062A \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629."
      });
      return;
    }
    const room = this.rooms.get(code);
    if (!room) {
      safeSend(ws, {
        type: "ROOM_CLOSED",
        messageAr: "\u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u063A\u0631\u0641\u0629\u060C \u064A\u0645\u0643\u0646\u0643 \u0625\u0646\u0634\u0627\u0621 \u063A\u0631\u0641\u0629 \u062C\u062F\u064A\u062F\u0629."
      });
      return;
    }
    let matchedSeat = null;
    for (const s of room.seats) {
      if (s && tokensEqual(s.tokenHash, rawToken)) {
        matchedSeat = s;
        break;
      }
    }
    if (!matchedSeat) {
      safeSend(ws, {
        type: "ERROR",
        code: "TOKEN_REJECTED",
        messageAr: "\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0645\u0642\u0639\u062F\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u063A\u0631\u0641\u0629."
      });
      return;
    }
    this.detachPreviousBinding(ws);
    if (matchedSeat.ws && matchedSeat.ws !== ws) {
      const oldWs = matchedSeat.ws;
      this.socketBindings.delete(oldWs);
      try {
        oldWs.close(4001, "Replaced by reconnect");
      } catch {
      }
    }
    matchedSeat.ws = ws;
    matchedSeat.connected = true;
    room.lastActivityAt = Date.now();
    this.socketBindings.set(ws, { roomCode: code, seat: matchedSeat.seat });
    this.maybeResumeOnReconnect(room);
    safeSend(ws, {
      type: "ROOM_AUTH",
      roomCode: code,
      seat: matchedSeat.seat,
      playerToken: rawToken,
      snapshot: this.serializeRoom(room)
    });
    this.broadcastRoomState(room);
  }
  startMatch(ws) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat } = bound;
    if (seat !== room.hostSeat) {
      safeSend(ws, {
        type: "ERROR",
        code: "HOST_ONLY",
        messageAr: "\u0635\u0627\u062D\u0628 \u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0642\u0637 \u064A\u0645\u0643\u0646\u0647 \u0628\u062F\u0621 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629."
      });
      return;
    }
    if (room.phase !== "WAITING") {
      return;
    }
    if (!room.seats[0] || !room.seats[1]) {
      safeSend(ws, {
        type: "ERROR",
        code: "NEED_TWO_PLAYERS",
        messageAr: "\u0627\u0646\u062A\u0638\u0631 \u0627\u0646\u0636\u0645\u0627\u0645 \u0635\u062F\u064A\u0642\u0643 \u0642\u0628\u0644 \u0628\u062F\u0621 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629."
      });
      return;
    }
    this.beginNewMatch(room);
  }
  beginNewMatch(room) {
    const formation = FORMATIONS[room.settings.format];
    const { plans, recycledPositions, expansionReasonAr } = buildRoundPlans(
      formation.slots,
      room.settings.selectedLeagues,
      room.settings.difficulty,
      room.settings.includeRetired,
      room.usedIds
    );
    if (recycledPositions.length > 0) {
      const recycledSet = new Set(recycledPositions);
      for (const p of ALL_PLAYERS) {
        if (recycledSet.has(p.position)) room.usedIds.delete(p.id);
      }
    }
    for (const plan of plans) {
      room.usedIds.add(plan.auctionPlayer.id);
      room.usedIds.add(plan.altPlayer.id);
    }
    room.plans = plans;
    room.roundIndex = 0;
    room.outcomes = [];
    room.lastOutcome = null;
    room.nextRoundEndsAt = null;
    room.matchNumber += 1;
    room.poolNotice = expansionReasonAr;
    for (const s of room.seats) {
      if (!s) continue;
      s.budget = room.settings.initialBudget;
      s.initialBudget = room.settings.initialBudget;
      s.picks = [];
      s.readyNext = false;
      s.rematchReady = false;
    }
    this.startBiddingRound(room, 0);
  }
  startBiddingRound(room, roundIndex) {
    this.clearRoomTimer(room);
    const now = Date.now();
    room.phase = "BIDDING";
    room.roundIndex = roundIndex;
    room.lastOutcome = null;
    room.nextRoundEndsAt = null;
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    room.resultPausedRemainingMs = null;
    room.lastActivityAt = now;
    room.bidding = {
      currentBid: 0,
      highBidder: null,
      raisesCount: 0,
      passed: [false, false],
      turnEndsAt: now + OPENING_TIMER_MS,
      timerDurationMs: OPENING_TIMER_MS,
      pausedRemainingMs: null
    };
    if (room.seats[0]) room.seats[0].readyNext = false;
    if (room.seats[1]) room.seats[1].readyNext = false;
    const gen = ++room.timerGen;
    room.timerHandle = setTimeout(() => {
      if (room.timerGen !== gen || room.phase !== "BIDDING") return;
      this.handleBiddingTimeout(room);
    }, OPENING_TIMER_MS);
    this.broadcastRoomState(room);
  }
  placeBid(ws, rawAmount) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat, seatObj } = bound;
    if (room.phase !== "BIDDING" || !room.bidding) {
      return;
    }
    if (room.pausedEndsAt !== null) {
      safeSend(ws, {
        type: "ERROR",
        code: "PAUSED_DISCONNECT",
        messageAr: "\u0627\u0644\u0639\u062F\u0627\u062F \u0645\u062A\u0648\u0642\u0641 \u0645\u0624\u0642\u062A\u0627\u064B \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0639\u0648\u062F\u0629 \u0627\u0644\u062E\u0635\u0645."
      });
      return;
    }
    const now = Date.now();
    if (now - seatObj.lastBidAt < BID_RATE_LIMIT_MS) {
      return;
    }
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || !Number.isSafeInteger(amount) || amount < 1 || amount > 500) {
      safeSend(ws, { type: "ERROR", code: "INVALID_BID", messageAr: "\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0632\u0627\u064A\u062F\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." });
      return;
    }
    if (room.bidding.highBidder === seat) {
      safeSend(ws, {
        type: "ERROR",
        code: "ALREADY_HIGH_BIDDER",
        messageAr: "\u0623\u0646\u062A \u0635\u0627\u062D\u0628 \u0623\u0639\u0644\u0649 \u0645\u0632\u0627\u064A\u062F\u0629 \u062D\u0627\u0644\u064A\u0627\u064B."
      });
      return;
    }
    if (room.bidding.passed[seat]) {
      safeSend(ws, {
        type: "ERROR",
        code: "ALREADY_FOLDED",
        messageAr: "\u0644\u0642\u062F \u0627\u0646\u0633\u062D\u0628\u062A \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u062C\u0648\u0644\u0629."
      });
      return;
    }
    if (amount <= room.bidding.currentBid) {
      safeSend(ws, {
        type: "ERROR",
        code: "BID_TOO_LOW",
        messageAr: "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0628\u0644\u063A\u0643 \u0623\u0639\u0644\u0649 \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u064A\u062F\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629."
      });
      return;
    }
    if (amount > seatObj.budget) {
      safeSend(ws, {
        type: "ERROR",
        code: "INSUFFICIENT_BUDGET",
        messageAr: `\u0631\u0635\u064A\u062F\u0643 \u0627\u0644\u0645\u062A\u0628\u0642\u064A (${seatObj.budget}M) \u0644\u0627 \u064A\u0643\u0641\u064A \u0644\u0647\u0630\u0627 \u0627\u0644\u0639\u0631\u0636.`
      });
      return;
    }
    seatObj.lastBidAt = now;
    room.lastActivityAt = now;
    room.bidding.currentBid = amount;
    room.bidding.highBidder = seat;
    room.bidding.raisesCount += 1;
    const otherSeat = seat === 0 ? 1 : 0;
    if (room.bidding.passed[otherSeat]) {
      this.settleRound(room, seat, amount, "fold");
      return;
    }
    const nextDuration = room.bidding.raisesCount >= FAST_RAISE_THRESHOLD ? FAST_RAISE_TIMER_MS : RAISE_TIMER_MS;
    room.bidding.timerDurationMs = nextDuration;
    room.bidding.turnEndsAt = now + nextDuration;
    this.clearRoomTimer(room);
    const gen = ++room.timerGen;
    room.timerHandle = setTimeout(() => {
      if (room.timerGen !== gen || room.phase !== "BIDDING") return;
      this.handleBiddingTimeout(room);
    }, nextDuration);
    this.broadcastRoomState(room);
  }
  foldRound(ws) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat } = bound;
    if (room.phase !== "BIDDING" || !room.bidding) return;
    if (room.pausedEndsAt !== null) {
      safeSend(ws, {
        type: "ERROR",
        code: "PAUSED_DISCONNECT",
        messageAr: "\u0627\u0644\u0639\u062F\u0627\u062F \u0645\u062A\u0648\u0642\u0641 \u0645\u0624\u0642\u062A\u0627\u064B \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0639\u0648\u062F\u0629 \u0627\u0644\u062E\u0635\u0645."
      });
      return;
    }
    if (room.bidding.highBidder === seat) {
      safeSend(ws, {
        type: "ERROR",
        code: "CANNOT_FOLD_HIGH",
        messageAr: "\u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0627\u0646\u0633\u062D\u0627\u0628 \u0648\u0623\u0646\u062A \u0635\u0627\u062D\u0628 \u0623\u0639\u0644\u0649 \u0639\u0631\u0636."
      });
      return;
    }
    if (room.bidding.passed[seat]) return;
    const otherSeat = seat === 0 ? 1 : 0;
    room.lastActivityAt = Date.now();
    room.bidding.passed[seat] = true;
    if (room.bidding.highBidder === null) {
      this.settleRound(room, otherSeat, 0, "fold");
      return;
    }
    if (room.bidding.highBidder === otherSeat) {
      this.settleRound(room, otherSeat, room.bidding.currentBid, "fold");
      return;
    }
  }
  handleBiddingTimeout(room) {
    if (room.phase !== "BIDDING" || !room.bidding) return;
    if (room.bidding.highBidder !== null) {
      this.settleRound(room, room.bidding.highBidder, room.bidding.currentBid, "timeout");
      return;
    }
    if (room.bidding.passed[0] && !room.bidding.passed[1]) {
      this.settleRound(room, 1, 0, "timeout");
      return;
    }
    if (room.bidding.passed[1] && !room.bidding.passed[0]) {
      this.settleRound(room, 0, 0, "timeout");
      return;
    }
    const winner = room.roundIndex % 2;
    this.settleRound(room, winner, 0, "all_passed_fallback");
  }
  settleRound(room, winnerIndex, winningPrice, reason) {
    this.clearRoomTimer(room);
    const plan = room.plans[room.roundIndex];
    if (!plan || !room.seats[0] || !room.seats[1]) return;
    const safePrice = Math.max(0, Math.min(winningPrice, room.seats[winnerIndex].budget));
    const outcome = {
      roundIndex: room.roundIndex,
      slot: plan.slot,
      auctionPlayer: plan.auctionPlayer,
      altPlayer: plan.altPlayer,
      winnerIndex,
      winningPrice: safePrice,
      reason
    };
    const applyPick = (seatObj, isWinner) => {
      const player = isWinner ? plan.auctionPlayer : plan.altPlayer;
      const price = isWinner ? safePrice : 0;
      seatObj.budget = Math.max(0, seatObj.budget - price);
      seatObj.picks.push({
        slotIndex: plan.slot.index,
        slotLabelAr: plan.slot.labelAr,
        position: plan.slot.position,
        player,
        price,
        isFree: !isWinner || price === 0
      });
      seatObj.readyNext = false;
    };
    applyPick(room.seats[0], winnerIndex === 0);
    applyPick(room.seats[1], winnerIndex === 1);
    room.outcomes.push(outcome);
    room.lastOutcome = outcome;
    room.bidding = null;
    room.pausedEndsAt = null;
    room.pauseReasonAr = null;
    room.resultPausedRemainingMs = null;
    room.phase = "ROUND_RESULT";
    room.lastActivityAt = Date.now();
    room.nextRoundEndsAt = Date.now() + ROUND_RESULT_AUTO_ADVANCE_MS;
    const gen = ++room.timerGen;
    room.timerHandle = setTimeout(() => {
      if (room.timerGen !== gen || room.phase !== "ROUND_RESULT") return;
      this.advanceFromRoundResult(room);
    }, ROUND_RESULT_AUTO_ADVANCE_MS);
    this.broadcastRoomState(room);
  }
  markReadyNext(ws) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seatObj } = bound;
    if (room.phase !== "ROUND_RESULT") return;
    seatObj.readyNext = true;
    room.lastActivityAt = Date.now();
    if (room.seats[0]?.readyNext && room.seats[1]?.readyNext) {
      this.advanceFromRoundResult(room);
      return;
    }
    this.broadcastRoomState(room);
  }
  advanceFromRoundResult(room) {
    this.clearRoomTimer(room);
    if (room.roundIndex + 1 < room.plans.length) {
      this.startBiddingRound(room, room.roundIndex + 1);
      return;
    }
    room.phase = "FINISHED";
    room.nextRoundEndsAt = null;
    room.bidding = null;
    room.lastActivityAt = Date.now();
    if (room.seats[0]) room.seats[0].rematchReady = false;
    if (room.seats[1]) room.seats[1].rematchReady = false;
    this.broadcastRoomState(room);
  }
  requestRematch(ws) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seatObj } = bound;
    if (room.phase !== "FINISHED") return;
    if (!room.seats[0] || !room.seats[1]) {
      safeSend(ws, {
        type: "ERROR",
        code: "NEED_TWO_PLAYERS",
        messageAr: "\u0627\u0644\u062E\u0635\u0645 \u063A\u0627\u062F\u0631 \u0627\u0644\u063A\u0631\u0641\u0629\u060C \u0627\u0641\u062A\u062D \u063A\u0631\u0641\u0629 \u062C\u062F\u064A\u062F\u0629 \u0644\u0644\u0639\u0628."
      });
      return;
    }
    seatObj.rematchReady = true;
    room.lastActivityAt = Date.now();
    if (room.seats[0].rematchReady && room.seats[1].rematchReady) {
      this.beginNewMatch(room);
      return;
    }
    this.broadcastRoomState(room);
  }
  sendReaction(ws, rawCode) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat, seatObj } = bound;
    if (!VALID_REACTIONS.has(rawCode)) return;
    const now = Date.now();
    if (now - seatObj.lastReactionAt < REACTION_RATE_LIMIT_MS) return;
    seatObj.lastReactionAt = now;
    room.lastActivityAt = now;
    const payload = {
      type: "REACTION",
      reaction: {
        id: `${now}-${seat}-${crypto.randomInt(1e3, 9999)}`,
        seat,
        senderName: seatObj.name,
        code: rawCode,
        timestamp: now
      }
    };
    for (const s of room.seats) {
      if (s?.ws) safeSend(s.ws, payload);
    }
  }
  leaveRoom(ws) {
    const bound = this.getBoundRoom(ws);
    if (!bound) return;
    const { room, seat, seatObj } = bound;
    const otherSeat = seat === 0 ? 1 : 0;
    this.socketBindings.delete(ws);
    if (room.phase === "WAITING" && seat !== room.hostSeat) {
      room.seats[seat] = null;
      room.lastActivityAt = Date.now();
      this.broadcastRoomState(room);
      return;
    }
    if (room.phase === "WAITING" && seat === room.hostSeat) {
      this.clearRoomTimer(room);
      const other2 = room.seats[otherSeat];
      if (other2?.ws) {
        this.socketBindings.delete(other2.ws);
        safeSend(other2.ws, {
          type: "ROOM_CLOSED",
          messageAr: "\u0623\u063A\u0644\u0642 \u0635\u0627\u062D\u0628 \u0627\u0644\u063A\u0631\u0641\u0629 \u0627\u0644\u063A\u0631\u0641\u0629."
        });
      }
      this.rooms.delete(room.code);
      return;
    }
    if (room.phase === "FINISHED") {
      room.seats[seat] = null;
      room.lastActivityAt = Date.now();
      if (!room.seats[otherSeat]) {
        this.clearRoomTimer(room);
        this.rooms.delete(room.code);
        return;
      }
      room.seats[otherSeat].rematchReady = false;
      this.broadcastRoomState(room);
      return;
    }
    this.clearRoomTimer(room);
    const other = room.seats[otherSeat];
    if (other?.ws) {
      this.socketBindings.delete(other.ws);
      safeSend(other.ws, {
        type: "ROOM_CLOSED",
        messageAr: `\u063A\u0627\u062F\u0631 ${seatObj.name} \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629\u060C \u0627\u0646\u062A\u0647\u062A \u0627\u0644\u063A\u0631\u0641\u0629.`
      });
    }
    this.rooms.delete(room.code);
  }
  clearRoomTimer(room) {
    room.timerGen += 1;
    if (room.timerHandle) {
      clearTimeout(room.timerHandle);
      room.timerHandle = null;
    }
  }
  cleanupStaleRooms() {
    const now = Date.now();
    for (const [code, room] of this.rooms.entries()) {
      const bothDisconnected = (!room.seats[0] || !room.seats[0].connected) && (!room.seats[1] || !room.seats[1].connected);
      const age = now - room.lastActivityAt;
      if (age > STALE_ROOM_MS || bothDisconnected && age > 5 * 60 * 1e3) {
        this.clearRoomTimer(room);
        this.rooms.delete(code);
      }
    }
    for (const [ip, list] of this.ipCreates.entries()) {
      const kept = list.filter((ts) => now - ts < IP_WINDOW_MS);
      if (kept.length === 0) this.ipCreates.delete(ip);
      else this.ipCreates.set(ip, kept);
    }
    for (const [ip, list] of this.ipJoins.entries()) {
      const kept = list.filter((ts) => now - ts < IP_WINDOW_MS);
      if (kept.length === 0) this.ipJoins.delete(ip);
      else this.ipJoins.set(ip, kept);
    }
  }
  serializeSeat(s) {
    if (!s) return null;
    return {
      seat: s.seat,
      name: s.name,
      connected: s.connected,
      budget: s.budget,
      initialBudget: s.initialBudget,
      picks: s.picks,
      readyNext: s.readyNext,
      rematchReady: s.rematchReady
    };
  }
  serializeRoom(room) {
    const activePlan = room.phase === "BIDDING" ? room.plans[room.roundIndex] : null;
    return {
      roomCode: room.code,
      hostSeat: room.hostSeat,
      phase: room.phase,
      settings: room.settings,
      seats: [this.serializeSeat(room.seats[0]), this.serializeSeat(room.seats[1])],
      roundIndex: room.roundIndex,
      totalRounds: room.plans.length,
      currentRound: activePlan ? {
        roundIndex: room.roundIndex,
        totalRounds: room.plans.length,
        slot: activePlan.slot,
        noBidWinnerSeat: room.roundIndex % 2,
        // CRITICAL: altPlayer is deliberately withheld until the server settles the round
        auctionPlayer: activePlan.auctionPlayer
      } : null,
      bidding: room.bidding ? {
        currentBid: room.bidding.currentBid,
        highBidder: room.bidding.highBidder,
        raisesCount: room.bidding.raisesCount,
        passed: [...room.bidding.passed],
        turnEndsAt: room.bidding.turnEndsAt,
        timerDurationMs: room.bidding.timerDurationMs,
        pausedRemainingMs: room.bidding.pausedRemainingMs
      } : null,
      lastOutcome: room.lastOutcome,
      nextRoundEndsAt: room.nextRoundEndsAt,
      pausedEndsAt: room.pausedEndsAt,
      pauseReasonAr: room.pauseReasonAr,
      outcomes: room.outcomes,
      poolNotice: room.poolNotice,
      serverNow: Date.now(),
      matchNumber: room.matchNumber
    };
  }
  broadcastRoomState(room) {
    const payload = {
      type: "ROOM_STATE",
      snapshot: this.serializeRoom(room)
    };
    for (const s of room.seats) {
      if (s?.ws) safeSend(s.ws, payload);
    }
  }
};

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var PORT = Number(process.env.PORT || 3e3);
var IS_PROD = process.env.NODE_ENV === "production";
var WS_PATH = "/ws/rooms";
var MAX_WS_PAYLOAD_BYTES = 8 * 1024;
function isAllowedOrigin(originHeader, hostHeader, forwardedHost) {
  if (!originHeader) return true;
  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    const candidates = /* @__PURE__ */ new Set();
    if (hostHeader) candidates.add(hostHeader.split(",")[0].trim().toLowerCase());
    if (forwardedHost) candidates.add(forwardedHost.split(",")[0].trim().toLowerCase());
    if (candidates.size === 0) return true;
    return candidates.has(originHost);
  } catch {
    return false;
  }
}
function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  const rawFwd = Array.isArray(fwd) ? fwd[0] : fwd;
  if (rawFwd) {
    const first = rawFwd.split(",")[0].trim();
    if (first) return first;
  }
  return req.socket.remoteAddress || "unknown";
}
async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const roomManager = new RoomManager();
  const aliveSockets = /* @__PURE__ */ new WeakSet();
  const socketIps = /* @__PURE__ */ new WeakMap();
  app.set("trust proxy", 1);
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, activeRooms: roomManager.getRoomCount() });
  });
  const wss = new WebSocketServer({
    noServer: true,
    maxPayload: MAX_WS_PAYLOAD_BYTES
  });
  const heartbeatInterval = setInterval(() => {
    for (const ws of wss.clients) {
      if (!aliveSockets.has(ws)) {
        roomManager.handleDisconnect(ws);
        ws.terminate();
        continue;
      }
      aliveSockets.delete(ws);
      try {
        ws.ping();
      } catch {
        ws.terminate();
      }
    }
  }, 15e3);
  heartbeatInterval.unref?.();
  server.on("upgrade", (req, socket, head) => {
    let pathname = "";
    try {
      pathname = new URL(req.url || "", "http://localhost").pathname;
    } catch {
      socket.destroy();
      return;
    }
    if (pathname !== WS_PATH) {
      socket.destroy();
      return;
    }
    const forwardedHost = Array.isArray(req.headers["x-forwarded-host"]) ? req.headers["x-forwarded-host"][0] : req.headers["x-forwarded-host"];
    if (!isAllowedOrigin(req.headers.origin, req.headers.host, forwardedHost)) {
      socket.write("HTTP/1.1 403 Forbidden\r\n\r\n");
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit("connection", ws, req);
    });
  });
  wss.on("connection", (ws, req) => {
    aliveSockets.add(ws);
    socketIps.set(ws, getClientIp(req));
    ws.on("pong", () => {
      aliveSockets.add(ws);
    });
    ws.on("message", (data, isBinary) => {
      aliveSockets.add(ws);
      if (isBinary) return;
      const text = typeof data === "string" ? data : data.toString("utf8");
      roomManager.handleMessage(ws, text, socketIps.get(ws) || "unknown");
    });
    ws.on("close", () => {
      roomManager.handleDisconnect(ws);
    });
    ws.on("error", () => {
      roomManager.handleDisconnect(ws);
    });
  });
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Malabi server listening on http://0.0.0.0:${PORT} (WS: ${WS_PATH})`);
  });
  const shutdown = () => {
    clearInterval(heartbeatInterval);
    roomManager.dispose();
    wss.close();
    server.close(() => process.exit(0));
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
