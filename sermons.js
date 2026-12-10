// ============================================================
//  SERMON LIST — edit this file to add or change sermons.
//
//  One sermon per line, with 9 parts separated by the | character:
//
//  Date | Title | Speaker | Scripture | Series | Topics | Questions | MP3 link | YouTube link
//
//  - Date is YYYY-MM-DD.
//  - Topics are separated by commas.
//  - Questions: 2 or 3 questions the sermon answers, each ending with ?
//  - MP3 link: paste the Internet Archive download link. Leave it
//    blank if the file isn't uploaded yet ("Audio coming soon" shows).
//  - YouTube link is optional.
//  - Lines starting with # are ignored.
//  To add a sermon, copy a line, paste it at the bottom, and change it.
// ============================================================
const SERMON_DATA = `
2026-09-20 | God Matters | Scott Sager | Exodus 3:14-15 | Ancient Matters | God, Creation, Worldview, Goodness of God, Doing Good | Why does what we believe about God shape everything else in our lives? What does Genesis 1 reveal about who God is? If God is good, why does life still hurt, and how do we show His goodness to others? | https://archive.org/download/cocgh-sermon-2026-09-27_202612/2026-09-20%20-%20God%20Matters%20-%20Scott%20Sager.mp3 | https://www.youtube.com/watch?v=4XVhTtlQ98c&t=7641s
2026-09-27 | God Matters II | Scott Sager | 2 Chronicles 5:13-14 | Ancient Matters | God's Love, Steadfast Love, Goodness of God, Psalm 136, Service | What does it mean that God's steadfast love endures forever? Why must we love God first, before loving others? How can God's love carry me through life's good and hard "speed bumps"? | https://archive.org/download/cocgh-sermon-2026-09-27/2026-09-27%20-%20God%20Matters%20II%20-%20Scott%20Sager.mp3 | https://www.youtube.com/watch?v=mxmqymLiD5E&t=7458s
2026-10-25 | Obedience Matters | Scott Sager | Matt. 7:24-27; 28:18-20 | Ancient Matters | Obedience, Discipleship, Great Commission, Hearing and doing | Is hearing God's word enough if I don't do what it says? Why does God ask for obedience, and how does it serve my good, my growth, and His glory? Is partial obedience really obedience? | https://archive.org/download/cocgh-sermon-2026-10-25/2026-10-25%20-%20Ancient%20Matters%20-%20Obedience%20Matters%20-%20Scott%20Sager.mp3 | https://www.youtube.com/watch?v=PKXSWbRtvDQ
2026-11-01 | Covenant Matters | Scott Sager | Jeremiah 31:31-34 | Ancient Matters | Covenant, New covenant, Baptism, Lord's Supper, Identity in Christ | What is the difference between a covenant and a contract? How did I enter into covenant with God through Jesus? What does being one of God's covenant people change about who I am? | https://archive.org/download/cocgh-sermon-2026-11-01/2026-11-01%20-%20Ancient%20Matters%20-%20Covenant%20Matters%20-%20Scott%20Sager.mp3 | https://www.youtube.com/watch?v=hrA2HY_pj4U
2026-11-08 | An Unstoppable Witness | Scott Tillman | Acts 5:17-25 |  | Evangelism, Courage, Persecution, Early church, Obeying God | What happens when following Jesus becomes costly? Why did the apostles keep preaching after being jailed and beaten? Will I obey God rather than seek people's approval? | https://archive.org/download/cocgh-sermon-2026-11-08/2026-11-08%20-%20An%20Unstoppable%20Witness%20-%20Scott%20Tillman.mp3 | https://www.youtube.com/watch?v=b5wMkTKK7j0
2026-11-15 | Love Does Never Fail - But Why? | Alexander Melirrytos | 1 Cor. 13:8 |  | Love, Grace, Forgiveness, Fear, Sharing the gospel | Why does God's love never fail? What does God's love do for us when we are broken, guilty, or afraid? How do I reflect that love to others who have never heard of it? | https://archive.org/download/cocgh-sermon-2026-11-15/2026-11-15%20-%20Love%20Does%20Never%20Fail%20-%20But%20Why%20-%20Alexander%20Melirrytos.mp3 | https://www.youtube.com/watch?v=xESydBaypl8&t=8004s
2026-11-22 | Thanksgiving Matters | Scott Sager | Colossians 3:15-17 | Ancient Matters | Thanksgiving, Gratitude, Remembering God, Prosperity, Worship | Why is it so easy to forget God when life is good? How does a thankful heart keep me remembering the Lord? How can I build gratitude into the rhythms of my life? | https://archive.org/download/cocgh-sermon-2026-11-22/2026-11-22%20-%20Ancient%20Matters%20-%20Thanksgiving%20Matters%20-%20Scott%20Sager.mp3 | https://www.youtube.com/watch?v=SXLo7hHtm4M
2026-11-29 | A Faith That Stands | Scott Tillman | Acts 6:8-15 |  | Faith, Courage, Service, Holy Spirit, Stephen, Forgiveness | What does it look like to live a life that is truly full? What can Stephen's life, not just his death, teach me about faithfulness? How should my faith show up when life gets hard? | https://archive.org/download/cocgh-sermon-2026-11-29/2026-11-29%20-%20A%20Faith%20That%20Stands%20-%20Scott%20Tillman.mp3 | https://www.youtube.com/watch?v=kc0_t9GIppw
2026-12-06 | The God Of All Comfort | Alex Gaw | 2 Corinthians 1:3-4 |  | Comfort, Suffering, Ministry, Encouragement, Strength | Why would God let His faithful servants suffer, and what does true ministry look like? How is the comfort God gives different from the comfort the world offers? How does receiving God's comfort make me a comforter of others? | https://archive.org/download/cocgh-sermon-2026-12-06/2026-12-06%20-%20The%20God%20Of%20All%20Comfort%20-%20Alex%20Gaw.mp3 | https://www.youtube.com/watch?v=LF817i57jWk
`;
