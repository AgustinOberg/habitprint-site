import { startAwards } from '@/client/awards';
import { startDays } from '@/client/day';
import { all, whenSeen } from '@/client/dom';
import { startFan } from '@/client/fan';
import { startNotice } from '@/client/notice';
import { startPad } from '@/client/pad';
import { startPhone } from '@/client/phone';
import { startSeals } from '@/client/seals';
import { startStores } from '@/client/stores';
import { startTides } from '@/client/tide';
import { startTimer } from '@/client/timer';
import { startWriter } from '@/client/writer';
import { startYear } from '@/client/year';

const { lang } = document.documentElement;
const assets = document.body.dataset.assets ?? '';

startSeals();
startStores();
startDays();
startPhone();
startWriter({ assets, lang });
startTimer();
startYear({ assets, lang });
startNotice();
startAwards();
startFan();
startTides();
startPad();

for (const element of all('[data-lands]')) {
  // By its place and not by its size, because some are taller than the screen of a phone.
  void whenSeen({ element, margin: '0px 0px -18% 0px' }).then(() =>
    element.classList.add('has-landed'),
  );
}
