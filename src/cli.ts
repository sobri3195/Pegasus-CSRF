import { HTTPParser } from "./HTTPParser";
import { Generator, GeneratorData, MODE, RequestData } from "./Generator";
import menu, { header } from "./Menu";
import { RequestValidator } from "./RequestValidator";
import * as fs from 'fs';


console.log(header);

const args = menu.argv;
const reqFile = args.r as string;
const reqContent = fs.readFileSync(reqFile).toString();
const parsedRequest = HTTPParser.fromString(reqContent);

const t = args.t as string;
const template = t ? fs.readFileSync(t).toString() : undefined;

if (parsedRequest) {
  // Validate request if validation is enabled
  if (args.v as boolean) {
    const validationResult = RequestValidator.validate(parsedRequest);
    if (!validationResult.valid) {
      console.error("Request validation failed:");
      validationResult.errors.forEach(error => console.error(` - ${error}`));
      process.exit(1);
    } else {
      console.log("Request validation successful.");
    }
  }
  
  const params: GeneratorData = {
    url: parsedRequest.url,
    method: parsedRequest.method,
    headers: parsedRequest.headers,
    body: parsedRequest.body,

    autoSubmit: args.a as boolean,
    mode: (() => {
      const mode = (args.m as string || "").toLowerCase();
      if (mode === "fetch") return MODE.FETCH;
      if (mode === "json") return MODE.JSON;
      if (mode === "xhr") return MODE.XML_HTTP_REQUEST;
      return MODE.FORM;
    })(),
    template: template,
    useTemplate: args.T as boolean,
    visible: args.s as boolean,
    encrypt: args.e as boolean,
    encryptionKey: args.k as string,
    submitDelay: args.d as number || 500,
    validate: args.v as boolean,
    buttonText: args.b as string || 'Submit',
    hideConsole: args.h as boolean,

    className: args.c as string
  };

  const htmlPayload = Generator.generate(params);

  const output = args.o as string;
  if (output) {
    fs.writeFileSync(output, htmlPayload);
    console.log("Wrote payload file to " + output);
  }
  else
    console.log(htmlPayload);
}
