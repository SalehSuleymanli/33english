"""Builds the branded Supabase auth emails (AZ / RU / EN) into supabase/templates/.
The language comes from the user's sign-up metadata (lang); English is the fallback."""
import os, html

OUT = os.path.join(os.path.dirname(__file__), "..", "supabase", "templates")

T = {
 "confirm": {
  "subject": {"en": "Confirm your 33English account", "az": "33English hesabınızı təsdiqləyin", "ru": "Подтвердите аккаунт 33English"},
  "title": {"en": "Welcome to 33English", "az": "33English-ə xoş gəldiniz", "ru": "Добро пожаловать в 33English"},
  "body": {"en": "Confirm your email to save your progress and continue on any device.", "az": "İrəliləyişinizi saxlamaq və istənilən cihazda davam etmək üçün emailinizi təsdiqləyin.", "ru": "Подтвердите email, чтобы сохранять прогресс и продолжать на любом устройстве."},
  "button": {"en": "Confirm email", "az": "Emaili təsdiqlə", "ru": "Подтвердить email"},
 },
 "recovery": {
  "subject": {"en": "Reset your 33English password", "az": "33English şifrənizi yeniləyin", "ru": "Сброс пароля 33English"},
  "title": {"en": "Reset your password", "az": "Şifrəni yeniləyin", "ru": "Сброс пароля"},
  "body": {"en": "Someone asked to reset the password for this account. If it was you, choose a new password below.", "az": "Bu hesab üçün şifrənin yenilənməsi istənilib. Sizsinizsə, aşağıdan yeni şifrə seçin.", "ru": "Кто-то запросил сброс пароля для этого аккаунта. Если это вы, задайте новый пароль ниже."},
  "button": {"en": "Choose a new password", "az": "Yeni şifrə seç", "ru": "Задать новый пароль"},
 },
 "magic_link": {
  "subject": {"en": "Your 33English sign-in link", "az": "33English giriş linkiniz", "ru": "Ссылка для входа в 33English"},
  "title": {"en": "Sign in to 33English", "az": "33English-ə daxil olun", "ru": "Вход в 33English"},
  "body": {"en": "Tap the button to sign in. The link works once and expires soon.", "az": "Daxil olmaq üçün düyməyə toxunun. Link bir dəfə işləyir və tezliklə vaxtı bitir.", "ru": "Нажмите кнопку, чтобы войти. Ссылка одноразовая и скоро истечёт."},
  "button": {"en": "Sign in", "az": "Daxil ol", "ru": "Войти"},
 },
 "email_change": {
  "subject": {"en": "Confirm your new email for 33English", "az": "33English üçün yeni emaili təsdiqləyin", "ru": "Подтвердите новый email для 33English"},
  "title": {"en": "Confirm your new email", "az": "Yeni emaili təsdiqləyin", "ru": "Подтвердите новый email"},
  "body": {"en": "Confirm that you want to use {{ .NewEmail }} for your 33English account.", "az": "33English hesabınız üçün {{ .NewEmail }} ünvanını istifadə etmək istədiyinizi təsdiqləyin.", "ru": "Подтвердите, что хотите использовать {{ .NewEmail }} для аккаунта 33English."},
  "button": {"en": "Confirm new email", "az": "Yeni emaili təsdiqlə", "ru": "Подтвердить новый email"},
 },
}
FOOT = {
 "en": "You got this email because someone used this address on 33english.com. If it wasn't you, ignore it — nothing will change.",
 "az": "Bu email ona görə gəlib ki, kimsə bu ünvanı 33english.com saytında istifadə edib. Siz deyilsinizsə, nəzərə almayın — heç nə dəyişməyəcək.",
 "ru": "Вы получили это письмо, потому что этот адрес указали на 33english.com. Если это были не вы, просто проигнорируйте письмо.",
}
LINK = {"en": "Button not working? Copy this link:", "az": "Düymə işləmir? Bu linki kopyalayın:", "ru": "Кнопка не работает? Скопируйте ссылку:"}

# Links use the token_hash flow, so they work in any browser or device (not only where the request was made).
CB = "https://33english.com/auth/callback?token_hash={{ .TokenHash }}&type="
LINKS = {"confirm": CB + "email", "recovery": CB + "recovery", "magic_link": CB + "email", "email_change": CB + "email_change"}

def block(k, l):
    t = T[k]
    url = LINKS[k]
    return f"""
<tr><td style="padding:0 40px"><h1 style="margin:0 0 12px;font-size:26px;line-height:1.2;font-weight:800;letter-spacing:-0.02em;color:#1d1d1f">{t['title'][l]}</h1>
<p style="margin:0 0 28px;font-size:16px;line-height:1.55;color:#424245">{t['body'][l]}</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:999px;background:#2f5bea"><a href="{url}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px">{t['button'][l]}</a></td></tr></table>
<p style="margin:28px 0 0;font-size:13px;line-height:1.5;color:#86868b">{LINK[l]}<br><a href="{url}" style="color:#2f5bea;word-break:break-all">{url}</a></p></td></tr>
<tr><td style="padding:32px 40px 36px"><p style="margin:0;border-top:1px solid #e5e5ea;padding-top:20px;font-size:12px;line-height:1.5;color:#86868b">{FOOT[l]}</p></td></tr>"""

def page(k):
    return f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>33English</title></head>
<body style="margin:0;padding:0;background:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
{{{{ $l := or .Data.lang "en" }}}}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7"><tr><td align="center" style="padding:40px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:24px">
<tr><td style="padding:36px 40px 28px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:8px"><img src="https://33english.com/icon-192.png" width="40" height="40" alt="33" style="display:block;border:0"></td><td style="font-size:22px;font-weight:800;letter-spacing:-0.03em;color:#2f5bea">English</td></tr></table></td></tr>
{{{{ if eq $l "az" }}}}{block(k,'az')}
{{{{ else if eq $l "ru" }}}}{block(k,'ru')}
{{{{ else }}}}{block(k,'en')}
{{{{ end }}}}
</table>
<p style="margin:20px 0 0;font-size:12px;color:#86868b">33English · <a href="https://33english.com" style="color:#86868b">33english.com</a></p>
</td></tr></table>
</body></html>
"""

os.makedirs(OUT, exist_ok=True)
subjects = []
for k, t in T.items():
    open(os.path.join(OUT, f"{k}.html"), "w").write(page(k))
    s = t["subject"]
    subjects.append(f'{k}: {{{{ $l := or .Data.lang "en" }}}}{{{{ if eq $l "az" }}}}{s["az"]}{{{{ else if eq $l "ru" }}}}{s["ru"]}{{{{ else }}}}{s["en"]}{{{{ end }}}}')
open(os.path.join(OUT, "subjects.txt"), "w").write("\n".join(subjects) + "\n")
print("ok")
