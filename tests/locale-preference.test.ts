import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  localeSuggestion,
  matchBrowserLocale,
  preferredLocale,
} from "../lib/i18n/preference";

describe("locale preference", () => {
  it("matches a regional browser language to a supported locale", () => {
    assert.equal(matchBrowserLocale(["pt-BR", "en-US"]), "pt");
    assert.equal(matchBrowserLocale(["ja-JP", "fr-CA"]), "fr");
    assert.equal(matchBrowserLocale(["ja-JP", "zh-CN"]), null);
  });

  it("prefers a saved choice over the browser language", () => {
    assert.deepEqual(
      preferredLocale({
        savedLocale: "de",
        browserLanguages: ["fr-FR"],
      }),
      { locale: "de", source: "saved" },
    );
  });

  it("falls back to the browser language, then English", () => {
    assert.deepEqual(
      preferredLocale({
        savedLocale: null,
        browserLanguages: ["es-MX"],
      }),
      { locale: "es", source: "browser" },
    );
    assert.deepEqual(
      preferredLocale({
        savedLocale: null,
        browserLanguages: ["ja-JP"],
      }),
      { locale: "en", source: "default" },
    );
  });

  it("suggests a language on an English URL without treating that as a redirect", () => {
    assert.deepEqual(
      localeSuggestion({
        pathname: "/privacy",
        savedLocale: null,
        browserLanguages: ["fr-FR"],
      }),
      { locale: "fr", source: "browser" },
    );
  });

  it("does not suggest leaving a prefixed locale URL", () => {
    assert.equal(
      localeSuggestion({
        pathname: "/de/privacy",
        savedLocale: "fr",
        browserLanguages: ["fr-FR"],
      }),
      null,
    );
  });

  it("does not suggest again when the saved choice is English", () => {
    assert.equal(
      localeSuggestion({
        pathname: "/",
        savedLocale: "en",
        browserLanguages: ["fr-FR"],
      }),
      null,
    );
  });

  it("offers a saved language when the visitor later opens an English URL", () => {
    assert.deepEqual(
      localeSuggestion({
        pathname: "/",
        savedLocale: "it",
        browserLanguages: ["en-US"],
      }),
      { locale: "it", source: "saved" },
    );
  });
});
