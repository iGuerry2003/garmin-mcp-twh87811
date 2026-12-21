import assert from "node:assert/strict";
import { test } from "node:test";
import { scrub } from "../src/scrub.ts";

// All values here are made up. Never paste real Garmin responses into this file: the repo is public.

test("removes the profile block that get_activity returns", () => {
  const activity = {
    activityId: 1,
    userProfileId: 999,
    metadataDTO: {
      lapCount: 3,
      userInfoDto: { displayname: "fake-id", fullname: "Fake Name", profileImageUrlLarge: "https://example.com/a.png" },
    },
  };
  assert.deepEqual(scrub(activity), { activityId: 1, metadataDTO: { lapCount: 3 } });
});

test("removes the profile identifier that get_profile_settings returns", () => {
  assert.deepEqual(scrub({ displayName: "fake-id", measurementSystem: "metric" }), { measurementSystem: "metric" });
});

test("removes names and photos wherever they appear", () => {
  assert.deepEqual(scrub([{ fullName: "Fake Name", profileImageUrlSmall: "https://example.com/b.png", steps: 10 }]), [{ steps: 10 }]);
});

test("still removes owner fields and GPS coordinates", () => {
  const activity = {
    ownerId: 1, ownerFullName: "Fake Name", userProfilePK: 2, userId: 3,
    startLatitude: 1.5, endLongitude: 2.5, geoPolylineDTO: { polyline: [] }, distance: 5000,
  };
  assert.deepEqual(scrub(activity), { distance: 5000 });
});

test("keeps training data, including names that are not personal", () => {
  const data = { activityName: "Morning run", averageHR: 140, activityType: { typeKey: "running" }, laps: [1, 2], note: null };
  assert.deepEqual(scrub(data), data);
});
