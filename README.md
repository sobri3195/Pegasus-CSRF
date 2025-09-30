# Pegasus-CSRF

Aplikasi proteksi CSRF untuk web.

**Author:** Sobri

```plaintext
 \____/\____/\_| \_\_|   \____/\_| \_|
                                      _____ ___________ 
          -.--.__|  ___| ___ \
          )  " '-, |__ | |_/ /
          ',' 2  \_ __||    / 
           \q \ .  \ |___| |\ \ 
        _.--'  '----.__
       /  ._      _.__ \__\
    _.'_.'  \_ .-._\_ '-, }-.__
   (,/ _.---;-(  . \ \   ~\__
 ____ (  .___\_\  \/_/ }
(      '-._ \   \ |
 '._       ),> _) >
    '-._ c='  Cooo  -._
        '-._           '.
            '-._         `\ '-._ c='  Cooo  -._
       snd      '-._       '.        '-._           '.
                    '-._     \
                        `~---'       snd      '-._       '.
```
                        `~---'

## Installationparses supplied requests to generate either a form or a fetch request. The payload can then be embedded in an html template.

```bash## Installation
npm install -g csrfer
``````bash
-g csrfer

## Usage:

```plaintext
Usage: csrfer [options]

Options:
  --version              Show version number
  -r, --request          Path to the request file to be used
  -m, --mode             Mode to generate the code. Available options: form, fetch. (Default is form)
  -a, --autosubmit       Auto submit the request on page loaded
  -s, --show             Show the form inputs (only for form mode)
  -o, --output           Output the payload to the specified file instead of STDOUTit the request on page load
  -t, --template         Path to an html template page. Use the placeholder {{CONTENT}} to specify where to  -s, --show             Show the form inputs (only for form mode)
                         inject the code (in html, not JS)utput           Output the payload to the specified file instead of STDOUT
  -T, --defaulttemplate  Use this option if you want the code to be injected into a default html page.}} to specify where to
  -h, --help             Show help

Examples:
  csrfer -r req.txt -m form -a                    Automatically submit a form request
  csrfer -r req.txt -m form -s                    Generate and shows a form to be submitted manuallymples:
  csrfer -r req.txt -m fetch -t my_template.html  Generates a fetch request and uses the supplied template  csrfer -r req.txt -m form -a                    Automatically submit a form request
                                                  pagext -m form -s                    Generate and shows a form to be submitted manually
r -r req.txt -m fetch -t my_template.html  Generates a fetch request and uses the supplied template
```                                   page

```

## Example output
```html
<!DOCTYPE html>
<html>
Example output```
<head>```html
  <title>This is Hello World page</title>
</head>

<body>
  <h1>Hello World</h1>  <title>This is Hello World page</title>
><head>
  <form id="csrf" name="csrf" action="http://localhost:8000/1.php" method="POST"
    enctype="application/x-www-form-urlencoded"><input id='destination' name='destination' type='hidden'
      value='123-123123-123' /><br><input id='amount' name='amount' type='hidden' value='50&#x20AC;' /><br><input  <h1>Hello World</h1>
      type='submit' value='submit'></form>
</body>="csrf" action="http://localhost:8000/1.php" method="POST"ello World</h1>
    enctype="application/x-www-form-urlencoded"><input id='destination' name='destination' type='hidden'
</html>' value='50&#x20AC;' /><br><input id="csrf" name="csrf" action="http://localhost:8000/1.php" method="POST"
```ation' name='destination' type='hidden'
><input

## Feature Highlights
- Parses raw HTTP requests including custom headers```
- Generates HTML form or fetch-based CSRF payloads
- Crafts autosubmitting demos for rapid proof-of-concept delivery
- Keeps cookies and authorization headers intact in exported payloads## Feature Highlights
- Supports multipart/form-data body reconstruction with boundary handling- Parses raw HTTP requests including custom headers
- Injects payloads into custom templates via the {{CONTENT}} placeholder or fetch-based CSRF payloads
- Offers optional field-visibility toggles for manual submission workflowsncept delivery
- Writes output to files or STDOUT for seamless toolchain integrationn exported payloads
- Normalizes header casing and line endings for consistent reproductionhandling
- Bundles a default HTML scaffold for quick standalone attack pagesderds
s- Supports multipart/form-data body reconstruction with boundary handling
## Licenseloads into custom templates via the {{CONTENT}} placeholder
ffers optional field-visibility toggles for manual submission workflows
This project is MIT licensedDOUT for seamless toolchain integration
## Project Links
- Repository: https://github.com/sobri3195

## Authorct is MIT licensede
- Letda Kes dr. Muhammad Sobri Maulana, S.Kom, CEH, OSCP, OSCE## Project Links
- Contact: muhammadsobrimaulana31@gmail.com.com/sobri3195

## Support the Project
- Donate: https://lynk.id/muhsobrimaulana- Letda Kes dr. Muhammad Sobri Maulana, S.Kom, CEH, OSCP, OSCE
: muhammadsobrimaulana31@gmail.com## Author
## Community
- YouTube: https://www.youtube.com/@muhammadsobrimaulana6013
- Telegram: https://t.me/winlin_exploit- Donate: https://lynk.id/muhsobrimaulana
- TikTok: https://www.tiktok.com/@dr.sobri
sobrimaulana
- YouTube: https://www.youtube.com/@muhammadsobrimaulana6013
https://t.me/winlin_exploit## Community
/www.youtube.com/@muhammadsobrimaulana6013





