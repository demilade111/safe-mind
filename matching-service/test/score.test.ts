import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreMatch, arrivalYearScore, ScoringProfile } from "../src/services/score";

const student: ScoringProfile = {
  homeCountry: "Nigeria",
  hostUniversity: "University of British Columbia",
  programType: "postgraduate",
  arrivalYear: 2025,
};

test("a mentor matching on every factor scores 1", () => {
  assert.equal(scoreMatch(student, { ...student }), 1);
});

test("home country carries 40% of the score", () => {
  const mentor: ScoringProfile = { homeCountry: "Nigeria", hostUniversity: null, programType: null, arrivalYear: null };
  assert.equal(scoreMatch(student, mentor), 0.44);
});

test("country comparison ignores case and surrounding spaces", () => {
  const mentor: ScoringProfile = { ...student, homeCountry: "  nigeria " };
  assert.equal(scoreMatch(student, mentor), 1);
});

test("a mentor sharing nothing gets only the arrival-year floor", () => {
  const mentor: ScoringProfile = { homeCountry: "Brazil", hostUniversity: "UofT", programType: "phd", arrivalYear: 2010 };
  assert.equal(scoreMatch(student, mentor), 0.04);
});

test("missing university or program never counts as a match", () => {
  const blank: ScoringProfile = { homeCountry: "Kenya", hostUniversity: null, programType: null, arrivalYear: null };
  assert.equal(scoreMatch(blank, { ...blank }), 0.44);
});

test("arrival year score decays with distance", () => {
  assert.equal(arrivalYearScore(2025, 2025), 0.2);
  assert.equal(arrivalYearScore(2025, 2023), 0.16);
  assert.equal(arrivalYearScore(2025, 2021), 0.12);
  assert.equal(arrivalYearScore(2025, 2015), 0.04);
  assert.equal(arrivalYearScore(null, 2025), 0.04);
});

test("closer mentors rank above distant ones", () => {
  const near: ScoringProfile = { ...student, hostUniversity: "UofT" };
  const far: ScoringProfile = { ...student, homeCountry: "India" };
  assert.ok(scoreMatch(student, near) > scoreMatch(student, far));
});
