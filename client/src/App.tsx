import { Route, Routes } from "react-router"
import Aloitus from "./components/Aloitus";
import LisaaRotu from "./components/LisaaRotu";
import type { Rotu } from "./types/rotu";
import { useEffect, useState } from "react";
import type { Metodi } from "./types/metodi";
import type { Haku } from "./types/haku";
import MuokkaaRotua from "./components/MuokkaaRotua";
import Rotusivu from "./components/Rotusivu";

export interface ApiData {
    rodut: Rotu[];
    virhe: string;
}

export interface LoginTiedot {
  token: string,
  rooli: "admin" | "kayttaja" | undefined;
}

const API_URL = "/api/rotu";

function App() {
    const [apiData, setApiData] = useState<ApiData>({
        rodut: [],
        virhe: "",
    })
    const [viesti, setViesti] = useState<string | undefined>("");
    const [valittuRotu, setValittuRotu] = useState<Rotu>({
        id: 0,
        nimi: "",
        koko: "",
        roturyhma: "",
        energisyys: 0,
        koulutettavuus: 0,
        turkinhoito: 0,
        lapsiystavallisyys: 0,
        kuvaus: ""
    });

    const [loginTiedot, setLoginTiedot] = useState<LoginTiedot>({
      token: "",
      rooli: undefined
    })

    const apiKutsu = async (
        metodi: Metodi = "GET",
        rotu?: Rotu,
        id?: number,
        haku?: Haku
    ): Promise<void> => {
      let url : string = API_URL;
      const params = new URLSearchParams();
      if(haku !== undefined && (haku?.nimi !== "" || haku?.roturyhma !== "" || haku?.koko !== "")) {
          if(haku.nimi !== "") {
              params.append("nimi", haku.nimi || "")
          }
          if(haku.koko != "") {
              params.append("koko", haku.koko || "")
          }
          if(haku.roturyhma !== "") {
              params.append("roturyhma", haku.roturyhma || "")
          }
          url = params ? `${API_URL}?${params.toString()}` : API_URL;
      }

      let asetukset: RequestInit = { method: metodi };

      if(metodi === "POST" || "PUT" || "DELETE") {
        asetukset.headers = { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loginTiedot.token}`
        };
        asetukset.body = JSON.stringify(rotu);

        if(metodi === "POST") {
          url = id !== undefined ? `${API_URL}/${id}` : API_URL;
        }

        if(metodi === "PUT") {
          url = `${API_URL}/${valittuRotu.id}`;
        }

        if(metodi === "DELETE") {
          url = id !== undefined ? `${API_URL}/${id}` : API_URL;
        }
      }

      try {
          const yhteys = await fetch(url, asetukset);
          if(yhteys.ok) {
              if(metodi === "DELETE") {
                  await apiKutsu("GET");
                  return;
              }
              const data: Rotu | Rotu[] = await yhteys.json();
              const rodut: Rotu[] = Array.isArray(data) ? data : [data];
              if(rodut.length === 0) {
                  setApiData({
                      rodut: rodut,
                      virhe: "Ei tuloksia. Kokeile toista hakukriteeriä."
                  });
              } else {
                  setApiData({
                      rodut: rodut,
                      virhe: ""
                  });
              }
          } else {
              let viesti: string = "";
              switch(yhteys.status) {
                  case 400:
                      viesti = "Virhe pyynnön tiedoissa";
                      break;
                  default:
                      viesti = "Odottamaton virhe palvelimella";
                      break;
              }
              setApiData((edellinen : ApiData) => ({
                  ...edellinen,
                  virhe: viesti
              }))
          }
      } catch {
          setApiData((edellinen : ApiData) => ({
              ...edellinen,
              virhe: "Palvelimeen ei saada yhteyttä"
          }));
      }
    };

    useEffect(() => {
        apiKutsu();
    }, []);

  return (
    <Routes>
      <Route path="/" element={<Aloitus apiKutsu={apiKutsu} apiData={apiData} viesti={viesti} 
        setViesti={setViesti} valittuRotu={valittuRotu} setValittuRotu={setValittuRotu}
        loginTiedot={loginTiedot} setLoginTiedot={setLoginTiedot}/>}/>
      <Route path="/:id" element={<Rotusivu valittuRotu={valittuRotu} setValittuRotu={setValittuRotu} 
        setApiData={setApiData}/>}/>
      <Route path="/lisaa" element={<LisaaRotu apiKutsu={apiKutsu} setViesti={setViesti}/>}/>
      <Route path="/:id/muokkaa" element={<MuokkaaRotua apiKutsu={apiKutsu} 
        setViesti={setViesti} valittuRotu={valittuRotu} setValittuRotu={setValittuRotu}
        setApiData={setApiData}/>}/>
    </Routes>
  );
}

export default App
