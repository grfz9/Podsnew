import { describe, expect, it } from 'vitest';
import { KNOWN_RECITERS, knownReciterRank, reciterMatches } from './reciters';

// Noms tels que mp3quran.net les écrit en français (relevés le 31 décembre 2026).
const LIVE: Record<string, string> = {
  'Mohamed El Louhaydan': 'Muhammad al-Luhaidan',
  'Yasser Al Doussari': 'Yasser al-Dossary',
  'Abderrahmane Soudais': 'Abdul Rahman al-Sudais',
  'Saoud Al Cherim': 'Saud al-Shuraim',
  'Maher Al Meaqli': 'Maher al-Muaiqly',
  'Ali Al-Houdayfi': 'Ali al-Hudhaify',
  'Salah Al Bedair': 'Salah al-Budair',
  'Abdellah Al-Johany': 'Abdullah al-Juhany',
  'Khaled Al Jalille': 'Khalid al-Jalil',
  'Bandar Balilah': 'Bandar Baleela',
  'Mishary Al Afasi': 'Mishary Alafasy',
  'Saad El Ghamidi': 'Saad al-Ghamdi',
  'Shaik Aboubaker Al-Chateri': 'Abu Bakr al-Shatri',
  'Naser Al Qattami': 'Nasser al-Qatami',
  'Ahmed El-Ajami': 'Ahmed al-Ajmi',
  'Idrees Abkr': 'Idris Abkar',
  'Ali Jabber': 'Ali Jaber',
  'Faress Abbad': 'Fares Abbad',
  'Hani Arrefay': 'Hani ar-Rifai',
  'Mohamed Ayoub': 'Muhammad Ayyub',
  'Abdellah Basfer': 'Abdullah Basfar',
  'Salah Boukhater': 'Salah Bukhatir',
  'Abdelbassit Abdelsamad': 'Abdul Basit Abdul Samad',
  'Mahmoud Khalil Al-Hussary': 'Mahmoud Khalil al-Husary',
  'Mohamed Seddik El Manchaoui': 'Muhammad Siddiq al-Minshawi',
};
const OTHERS = ['Asim Al-Luhaidan', 'Khalid Al-Shoraimy', 'Khalid Algamdi', 'Ahmad Alhuthaifi', 'Ibrahim Aldosari', 'Sami Al-Dosari', 'Yasser Salamah', 'Mahmood Al rifai', 'Nabil Al Rifay', 'Maher Shakhashero', 'Mal-Allah Abdulrhman Aljaber'];

describe('récitateurs connus', () => {
  it('reconnaît chacun sous le nom donné par mp3quran.net', () => {
    for (const [name, label] of Object.entries(LIVE)) expect([name, KNOWN_RECITERS[knownReciterRank(name)]?.label]).toEqual([name, label]);
    expect(new Set(Object.values(LIVE)).size).toBe(KNOWN_RECITERS.length);
  });
  it('reconnaît aussi leur nom habituel', () => {
    for (const { label } of KNOWN_RECITERS) expect([label, KNOWN_RECITERS[knownReciterRank(label)]?.label]).toEqual([label, label]);
  });
  it('ne les confond pas avec leurs homonymes', () => {
    for (const name of OTHERS) expect([name, knownReciterRank(name)]).toEqual([name, -1]);
  });
  it('trouve Yasser Al-Dossari quelle que soit l’orthographe', () => {
    for (const q of ['dossari', 'Dossary', 'doussari', 'yasser al dossari']) expect(reciterMatches('Yasser Al Doussari', q)).toBe(true);
  });
});
