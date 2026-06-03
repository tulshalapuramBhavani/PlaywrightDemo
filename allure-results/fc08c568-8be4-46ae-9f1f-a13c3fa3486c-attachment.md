# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: autoSuggestion.spec.js >> autosuggest
- Location: tests\autoSuggestion.spec.js:2:1

# Error details

```
TypeError: element.textContext is not a function
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - link "About" [ref=e4] [cursor=pointer]:
      - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
    - link "Store" [ref=e5] [cursor=pointer]:
      - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
    - generic [ref=e7]:
      - generic [ref=e8]:
        - link "Gmail" [ref=e10] [cursor=pointer]:
          - /url: https://mail.google.com/mail/&ogbl
        - link "Search for Images" [ref=e12] [cursor=pointer]:
          - /url: https://www.google.com/imghp?hl=en&ogbl
          - text: Images
      - button "Google apps" [ref=e15] [cursor=pointer]:
        - img [ref=e16]
      - link "Sign in" [ref=e20] [cursor=pointer]:
        - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/&ec=futura_exp_og_so_72776762_e
  - generic [ref=e22]:
    - link "Men's IPL 2026 Finals" [ref=e23] [cursor=pointer]:
      - /url: /search?sca_esv=535308282edc524d&q=The+humidity+during+the+evening+games+has+been+wild.+Does+that+actually+make+the+ball+harder+to+grip+for+the+spinners,+or+are+the+pacers+struggling+more+with+the+wet+ball%3F&udm=50&oi=ddle&noiga=1&ct=460149016&peek_pws=0&aep=84&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQPQgG
      - img "Men's IPL 2026 Finals" [ref=e25]
    - button "Share" [ref=e27]:
      - generic "Share" [ref=e28] [cursor=pointer]:
        - img [ref=e32]
  - search [ref=e35]:
    - generic [ref=e37]:
      - generic [ref=e39]:
        - button "Add files and tools" [ref=e42] [cursor=pointer]:
          - img [ref=e44]
        - combobox "Search" [expanded] [ref=e47]:
          - text: automation
          - listbox [ref=e49]:
            - generic [ref=e50]:
              - img [ref=e52]
              - option "automation" [ref=e55]:
                - generic [ref=e56]: automation
            - generic [ref=e57]:
              - img [ref=e59]
              - option "automation testing" [ref=e62]:
                - generic [ref=e63]: automation testing
            - option "automation anywhere" [ref=e68]:
              - generic [ref=e69]: Automation Anywhere
            - generic [ref=e70]:
              - img [ref=e72]
              - option "automation meaning" [ref=e75]:
                - generic [ref=e76]: automation meaning
            - generic [ref=e77]:
              - img [ref=e79]
              - option "automation testing tools" [ref=e82]:
                - generic [ref=e83]: automation testing tools
            - generic [ref=e84]:
              - img [ref=e86]
              - option "automation tools" [ref=e89]:
                - generic [ref=e90]: automation tools
            - generic [ref=e91]:
              - img [ref=e93]
              - option "automation vnrvjiet" [ref=e96]:
                - generic [ref=e97]: automation vnrvjiet
            - generic [ref=e98]:
              - img [ref=e100]
              - option "automation step by step" [ref=e103]:
                - generic [ref=e104]: automation step by step
            - generic [ref=e105]:
              - img [ref=e107]
              - option "automation engineer" [ref=e110]:
                - generic [ref=e111]: automation engineer
            - generic [ref=e112]:
              - img [ref=e114]
              - option "automation testing practice" [ref=e117]:
                - generic [ref=e118]: automation testing practice
        - generic [ref=e119]:
          - button "Clear" [ref=e121] [cursor=pointer]:
            - img [ref=e123]
          - link "AI Mode" [ref=e125] [cursor=pointer]:
            - generic [ref=e127]:
              - generic [ref=e128]: AI Mode
              - img [ref=e130]
      - generic [ref=e132]:
        - generic [ref=e136]:
          - button "Google Search" [ref=e137] [cursor=pointer]
          - button "I'm Feeling Lucky" [ref=e138] [cursor=pointer]
        - button "Report inappropriate predictions" [ref=e139] [cursor=pointer]:
          - generic [ref=e140]: Report inappropriate predictions
      - generic [ref=e142]:
        - button "Google Search" [ref=e143] [cursor=pointer]
        - button "I'm Feeling Lucky" [ref=e144] [cursor=pointer]
  - generic [ref=e145]:
    - generic:
      - generic:
        - generic:
          - generic:
            - generic:
              - generic:
                - generic:
                  - generic:
                    - dialog "Choose Chrome, the browser built by Google":
                      - generic [ref=e154]:
                        - generic [ref=e155]:
                          - generic [ref=e156]: Choose Chrome, the browser built by Google
                          - generic [ref=e157]: Try a fast, secure browser with automatic updates
                          - generic [ref=e158]:
                            - text: By downloading Chrome, you agree to the
                            - link "Google Terms of Service" [ref=e159] [cursor=pointer]:
                              - /url: https://policies.google.com/terms
                            - text: and
                            - link "Chrome and ChromeOS Additional Terms of Service" [ref=e160] [cursor=pointer]:
                              - /url: https://www.google.com/chrome/terms/
                            - text: .
                          - checkbox "Help make Google Chrome better by automatically sending usage statistics and crash reports to Google. Learn more." [ref=e162]:
                            - checkbox "Help make Google Chrome better by automatically sending usage statistics and crash reports to Google. Learn more." [checked] [ref=e163]
                            - generic [ref=e164]:
                              - text: Help make Google Chrome better by automatically sending usage statistics and crash reports to Google.
                              - link "Learn more" [ref=e165] [cursor=pointer]:
                                - /url: https://support.google.com/chrome/answer/96817
                              - text: .
                        - generic [ref=e166]:
                          - button "Do not use Chrome" [ref=e167] [cursor=pointer]:
                            - generic [ref=e169]: Do not use Chrome
                          - button "Download Chrome" [ref=e170] [cursor=pointer]:
                            - generic [ref=e172]: Download Chrome
    - generic [ref=e174]:
      - text: "Google offered in:"
      - link "हिन्दी" [ref=e175] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=hi&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCDk
      - link "বাংলা" [ref=e176] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=bn&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCDo
      - link "తెలుగు" [ref=e177] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=te&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCDs
      - link "मराठी" [ref=e178] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=mr&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCDw
      - link "தமிழ்" [ref=e179] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=ta&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCD0
      - link "ગુજરાતી" [ref=e180] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=gu&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCD4
      - link "ಕನ್ನಡ" [ref=e181] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=kn&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCD8
      - link "മലയാളം" [ref=e182] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=ml&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCEA
      - link "ਪੰਜਾਬੀ" [ref=e183] [cursor=pointer]:
        - /url: https://www.google.com/setprefs?sig=0_dYjLyOwzAE2gsXkKk-GCJQtaJYo%3D&hl=pa&source=homepage&sa=X&ved=0ahUKEwjY8rjfx-aUAxVIrVYBHcp8JXwQ2ZgBCEE
  - contentinfo [ref=e185]:
    - generic [ref=e186]: India
    - generic [ref=e187]:
      - generic [ref=e188]:
        - link "Advertising" [ref=e189] [cursor=pointer]:
          - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
        - link "Business" [ref=e190] [cursor=pointer]:
          - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
        - link "How Search works" [ref=e191] [cursor=pointer]:
          - /url: https://google.com/search/howsearchworks/?fg=1
      - generic [ref=e192]:
        - link "Privacy" [ref=e193] [cursor=pointer]:
          - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
        - link "Terms" [ref=e194] [cursor=pointer]:
          - /url: https://policies.google.com/terms?hl=en-IN&fg=1
        - button "Settings" [ref=e198] [cursor=pointer]:
          - generic [ref=e199]: Settings
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test')
  2  | test("autosuggest",async({page})=>
  3  | {
  4  | 
  5  |     await page.goto("https://www.google.com/");
  6  | await page.locator("textarea[name='q']").type("automation");
  7  | const list=await page.locator("div[id='Alh6id'] ul li span").all();
  8  | for(let element of list)
  9  | {
> 10 |  const text=await element.textContext();
     |                           ^ TypeError: element.textContext is not a function
  11 |     
  12 |     if(text.includes("testing"))
  13 |     {
  14 |       await element.click();
  15 |       break;
  16 |     }
  17 |     
  18 | }
  19 | 
  20 | 
  21 | 
  22 | 
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
  28 | 
  29 | 
  30 | 
  31 | })
```