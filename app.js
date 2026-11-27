const topic = document.getElementById('topic');
const style = document.getElementById('style');
const mood = document.getElementById('mood');
const lyricOutput = document.getElementById('lyricOutput');

document.getElementById('lyricBtn').addEventListener('click', () => {
  const subject = topic.value.trim();
  if (!subject) {
    lyricOutput.textContent = 'သီချင်းအကြောင်းအရာကို အရင်ရေးထည့်ပါ။';
    return;
  }
  lyricOutput.textContent =
`[Verse 1]
${subject} အကြောင်းကို ရင်ထဲမှာ သိမ်းထားတယ်
အချိန်တွေပြောင်းလဲလည်း မမေ့နိုင်သေးဘူး
${mood.value} ခံစားချက်နဲ့ သီချင်းတစ်ပုဒ် ရေးမယ်

[Chorus]
ဒီအမှတ်တရတွေ သံစဉ်ဖြစ်လာမယ်
နှလုံးသားထဲက စကားတွေ သီချင်းဖြစ်လာမယ်

စတိုင်: ${style.value}
မှတ်ချက်: ဒီစာသားသည် နမူနာသာဖြစ်ပြီး AI ဝန်ဆောင်မှုနဲ့ ချိတ်ဆက်ထားခြင်း မရှိသေးပါ။`;
});

const audioFile = document.getElementById('audioFile');
const audioPreview = document.getElementById('audioPreview');
audioFile.addEventListener('change', () => {
  const file = audioFile.files[0];
  if (!file) return;
  document.getElementById('fileName').textContent = `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
  audioPreview.src = URL.createObjectURL(file);
  audioPreview.hidden = false;
});

document.getElementById('mixBtn').addEventListener('click', () => {
  const selected = [...document.querySelectorAll('.instruments input:checked')]
    .map(input => input.parentElement.textContent.trim());
  document.getElementById('mixOutput').textContent = selected.length
    ? `ရွေးထားသော တူရိယာများ: ${selected.join(', ')}\nဒီအစမ်းဗားရှင်းမှာ တီးလုံးထုတ်လုပ်ခြင်း မပါသေးပါ။`
    : 'တူရိယာ အနည်းဆုံးတစ်ခု ရွေးပါ။';
});
