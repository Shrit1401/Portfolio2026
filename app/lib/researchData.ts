import { Research } from "./types";

export const researchPosts: Research[] = [
  {
    title: "The Paradox of Inspiration",
    description: "Wanting to make something like Farza turned into wanting to become Farza. Notes on getting back to the kid who just made things.",
    date: "2026-11-29T12:00:00.000Z",
    slug: { current: "the-paradox-of-inspiration" },
    cover: "/covers/the-paradox-of-inspiration.jpg",
    coverCredit: "© 2013 Studio Ghibli, NDHDMTK",
    coverAspect: "5 / 2",
    tags: [{ name: "Thoughts", slug: { current: "thoughts" } }],
    markdown: `When I was a kid, I spent months making games nobody would ever play.

<figure>
  <img src="/research/the-paradox-of-inspiration/hackathon.jpg" alt="Me with my classmates and teachers after winning a hackathon in 4th class, circled in red" />
  <figcaption>me winning a hackathon in 4th class</figcaption>
</figure>

I had this old laptop running Windows 7 that couldn't support the latest version of Unity. I would spend weeks rewriting features just to make them work on an older version.

It's funny. Nobody was paying me to learn the physics behind the trajectory of a missile. I just wanted my missiles to fly a certain way. And somehow, that was enough.

As I grew older, I got pretty good at programming and, at one point, good amount of money. But once I did, I felt a little lost. I hadn't made enough money to retire or anything, but I didn't know what I wanted to do next.

Until then, I had spent my life making whatever looked cool to me. Now, nothing seemed particularly cool.

One evening, while looking for something to watch over dinner, I came across a livestream from something called Buildspace, which I had registered for out of curiosity.

Sometimes I wonder what would've happened if I hadn't clicked on it.

That's when I first saw @FarzaTV.

It's hard to explain what I felt that evening without sounding a little insane. I remember the posters behind him, the way he spoke

<figure>
  <img src="/research/the-paradox-of-inspiration/farza-and-bonzo.jpg" alt="Farza and Bonzo on the Buildspace s5 kickoff livestream, with posters on the wall behind them" />
  <figcaption>farza w bonzo, see the poster in bg so cool</figcaption>
</figure>

It felt like watching Bob Ross paint, except the thing being made was a company.

Until then, I had thought of companies as serious things that existed to make money. I never knew you could express so much of yourself through one. There was something beautiful about the amount of personality he put into his work.

I remember wanting to have posters like those in my own office someday. Such a small, stupid detail, but I still think about it.

For the first time in a while, I felt like the kid writing random scripts on his Windows 7 laptop.

But somewhere along the way, wanting to make something like Farza turned into wanting to become Farza.

I copied parts of his newsletter, studied his launches, recreated one of his products, and became obsessed with going viral. I thought that if I did things the way he did, I could eventually make something as beautiful as Buildspace.

The more I tried, the less I enjoyed building. I started caring more about how many people saw my work than whether anyone actually used it.

Which is funny, because what I loved most about Farza was how much of himself I could see in his work. And here I was, slowly removing myself from mine.

I still get inspired by people all the time. Watching Dhravya build Supermemory makes me want to write better software. Watching Bonzo's videos makes me want to pick up a camera.

I don't think there's anything wrong with wanting to recreate something you love. That's how I learned most of what I know.

But there's a difference between looking at someone's work and thinking, I want to make something that beautiful, and looking at someone and thinking, I wish I were them.

For a long time, I thought great people had some sort of vision that I was missing. I felt stupid for not knowing what I wanted to build five years from now.

But when I was making games as a kid, I barely knew what I was going to make the next day. I just kept finding things I wanted to try.

Lately, I've realized that the person I want to become is probably a lot closer to the kid I used to be.

That kid would've lost his mind if someone told him he could try a hundred different ideas, even if most of them failed.

I still want to build a company with its own personality. I want to make beautiful videos. I want to make something that makes someone feel the way I felt watching that Buildspace Vids.

And maybe it's the goofy kid in me, the one willing to make cringe videos, ask stupid questions, and spend an unreasonable amount of time on something he finds cool, who will eventually make it happen.

I hope I keep finding people whose work makes my eyes light up.

And I hope I never get so caught up in becoming someone great that I forget how much fun it is to make something cool.

Shrit

*I'm still figuring this out, idk if this is common for everyone, it's just something I've noticed about myself recently, something I'm trying to change, and felt like writing about.*
`,
  },
  {
    title: "Your Mom Doesn’t Care Which Model You Use",
    description: "What I found when I started asking people in college what they do with AI.",
    date: "2026-11-03T12:00:00.000Z",
    slug: { current: "your-mom-doesnt-care-which-model-you-use" },
    cover: "/covers/your-mom-doesnt-care-which-model-you-use.jpg",
    coverCredit: "© 1989 Eiko Kadono/Hayao Miyazaki/Studio Ghibli, NH",
    tags: [{ name: "AI", slug: { current: "ai" } }],
    markdown: `I've been following AI closely for a while. I don't care much about which model is ahead, but I keep asking people in college what they're doing with it. The answers are a lot stranger than I expected.

Around November last year, I stopped writing most of my code myself. I thought I was late in this AI race. Then I started talking to my classmates and found that plenty were still writing most of it by hand. I honestly couldn't understand why. Why spend so much time on code you could ask AI to write for you?

My roommate and I had made a little bubble. We'd try new models, send each other things, and talk about what we could build. From inside our room, this way of working felt normal.

# What people think AI is

A friend studying law uses AI for research but doesn't see why she'd use it for a small task in Excel. She's completely against AI art. Another friend is excited about doing more work herself and spending less money. My classmates are thinking about assignments and jobs.

I usually have something I want to make. That's where my mind goes first.

One designer friend told me she didn't see the point of being a designer if AI could do the work. She preferred to use less of it.

I asked why a client would care. If I could give them something just as good, faster and for less money, wouldn't they choose that? She said some people would still want a person to make it.

I still think plenty of clients will choose the cheaper option. But I was talking about saving them money. She was trying to work out what would happen to something she'd learned to do.

A few days ago, a friend and I were eating lunch while Claude Code rebuilt a website from her phone. It was writing the code and putting everything into the right folders.

I used to sit at my computer and do all of that. Open the terminal, set up the project, write the code, fix what broke. Now it was happening while we ate.

I loved watching it. I also felt a little useless. I'd spent years learning to do this, and here it was, running on a phone during lunch. I still wanted it to get better. I just hadn't expected that to feel so strange.

# What are we supposed to learn?

Some of my classmates are following the same plan their seniors did: learn data structures and algorithms, practise interview questions, and get a job. When I ask why, some say it's what the seniors told them to do.

I don't like that answer. A senior can tell you how they got hired. They can't tell you what your work will look like four years from now. AI labs are shipping something new almost every day. How can you expect everything to stay the same for the next four years?

But I wasn't giving them much of an answer either. I kept asking why they should learn things AI could already do.

I'd learned to code before I had these tools. That helps me know what to ask for and when something looks wrong. It's easy to forget how much I'm using that knowledge while telling someone else they don't need to learn it.

A friend told me she was learning HTML, one of the basics of making a website. I laughed a little and asked why. She was dead serious. She wanted to start with the basics and understand how things worked.

I liked that. I also wanted to see what she'd come up with if she got a taste of what frontier models could code in a day. So I gave her access to my AI subscription and told her to go all in.

The next day, she showed me a website she'd made for her mother's bakery.

It was beautiful. She'd barely started learning to code, and she'd already made something for her mom. Now she wanted to build more tools for the family business, including a way to keep track of customers. She was finding ideas in problems she'd seen at home.

Then I started asking about deploying the website and making sure it worked. There was a lot more for her to learn from it.

She said she wanted to understand the code, but as far as I could tell, she hadn't gone back to work through it. I hoped the site would make her curious. I was also pushing her to learn, so I can't say how much she'd have learned on her own.

When I learned to code, wanting to see my idea work was what got me through the confusing parts. I didn't have to enjoy all of them. If I wanted the website, I had to learn enough to make it. The reward was on the other side of the work.

She got the reward on the first day.

What would make her go back? I could tell her it was good to understand the code, but she'd already seen her idea on the screen. Learning how it worked now looked like extra homework. I'd helped her skip the parts that slowed me down. Some of those were also the parts that made me learn.

# A day to try

I tried the same thing with another friend. I let him use Codex, and he started building a product he thought people would want.

He soon started thinking about how to find out what people wanted, so I told him what I'd been trying. He started doing something similar. His process needed work, but he had something to work on. I've spent plenty of time thinking about what to build without getting that far.

The friend who made the bakery website later started making little 3D bots to help her with daily tasks.

I love that she kept coming up with things. I gave her access to a tool for a day. I couldn't have picked all those ideas for her.

It makes me wonder how many people in college have something they'd like to make but assume they can't. If coding was the only thing stopping them, how many could now build [something beautiful](/posts/not-being-ambitious-is-also-fine)?

# Who are we building for?

My mother makes timetables for her teachers every Sunday. I'd like to help her learn AI by working on that together. I want her to get comfortable enough to try other ideas herself, without waiting for me to help.

A lot of the tools I see seem built for people like me, people who already know the technical side well. I'll install something unfamiliar and spend an afternoon figuring it out. I enjoy some of that. Someone trying to finish their work might reasonably wonder why I've given them more work.

For the last few years, much of the AI progress I followed was about writing code. That made it easy for people like me to see what it could do. I think we're now starting to make that power easier for other people to use.

I'd like someone who's never written code to be able to explain what they need and work with AI to make it. There are so many people who know a problem well but have never had a way to build their own answer.

When I went home, my father was working in Excel. A friend's father, who works as a manager at a non-tech company, seemed to think AI was something to stay away from.

For some people I spoke to, AI seemed like a person they'd heard bad things about but had never really met. If you mostly hear about jobs going away and people's work being copied, a timetable probably isn't what comes to mind.

That means getting better at parts of the work I've often avoided. Writing code used to take long enough that I could feel busy without finding out whether anyone wanted the thing I was making. AI lets me get to that uncomfortable question much sooner.

I still have to talk to people, give them a reason to try it, and find out why they don't come back. Making another feature is often easier than having those conversations. It's also easier to mistake for progress.

Watching Farza talk about what he's building makes me want to get back to my own ideas. I like seeing what got someone started. My friend wanted to help her mother's bakery. You can understand why that matters to her without knowing anything about the code.

That's how I'd like to share my work. I want someone to see an attempt and feel comfortable making one of their own, even if they're still figuring things out.

There are people all over my college who know about problems I don't. They've grown up in different homes, helped with different work, and had different ideas. I'd love to see what they make once they get a chance to try.

And I'd love for my mom to show me something she made with AI on her own. Something useful for her teachers that I wouldn't have thought to build. I'd want to sit with her and hear how she did it.

Shrit

*I get curious about things, so I run little experiments to keep the scientist in me busy. I'm still figuring things out, and I could be wrong about plenty of this :)*
`,
  },
  {
    title: "Not Being Ambitious Is Also Fine",
    description: "Why don't more people try to build something they like?",
    date: "2026-09-30T10:43:15.000Z",
    slug: { current: "not-being-ambitious-is-also-fine" },
    cover: "/covers/not-being-ambitious-is-also-fine.jpg",
    coverCredit: "© 1995 Aoi Hiiragi, Shueisha/Hayao Miyazaki/Studio Ghibli, NH",
    coverAspect: "5 / 2",
    tags: [{ name: "Thoughts", slug: { current: "thoughts" } }],
    markdown: `**Why don't more people try to build something they like?**

I've been trying to understand this since I came to college. When I ask people what they want to do, I tend to get the same answers. Get through college. Sit for placements. Go abroad for further studies. Find a job.

When I ask about passion, they say they're still looking for things that excites them.

I started to realise that, for many of them, work was something they had to do so they could enjoy the rest of their lives.

That was something I couldn't get my head around, You have one life. There are problems you could solve, films you could make, robots you could build. You could spend years getting good at any of these things. What was making people hesitate?

At first, I thought there were two kinds of people: those who were ambitious and those who weren't.

But the more I talked to people, the less sense that made.

# Ambition and passion

When I say, *"I wish people would do something"*, I don't mean they should all them should start companies. I'd be just as interested in someone learning an language, picking up a instrument, or making furniture. How long they've been doing it for matters less to me than how much they care.

And even that is hard to judge from one conversation.

Someone might want a stable job to support their parents. Someone else might want free time to play games with friends. Or they might just want a small place they can call home.

I don't get to dismiss a life that doesn't look like mine.

Wanting to do something big doesn't mean you're interested in the work it takes. You can want to be a founder without wanting to run a company. You can dream of making films without wanting to spend your days writing and editing them.

It's quite easy to fall in love with the person you imagine becoming. You may know very little about how that person spends their day.

Going to gym for example, I go because I want to be healthier and look better in six months. I don't particularly like lifting weights.

I like to call such people, “larpers” for wanting an identity more than the work behind it. But here I am, going to the gym for the result. And I'm still going. The effort doesn't become fake just because I want what comes after it.

So ambition and passion seem like different things to me.

Ambition is the vision of who you want to become. Passion is caring about something enough to keep spending time on it.

Ideally, you'd have both. They need be together always.

That makes my original question harder to answer. Am I judging people simply by whether they've started making things? Someone who seems to be only consuming might still be figuring out what they want to make.

I don't have a good answer yet.

# Finding something to care about

I think some of this confusion comes from how I've grown up.

You study because there's an exam. You code because there's a lab submission. You get an internship because everyone around you is getting one. Eventually, you get a job because, of course, you need a salary.

Each step seems sensible. It gets you somewhere.

But after years of this, you start asking yourself what you'd do without being told where to go next. What would I spend 200 hours getting good at if nobody had asked me to? Would I do it just because I liked it, even if it gave me nothing to post on LinkedIn?

I sometimes think people who do great things begin as rebels before they even know what they're rebelling for. Something makes them question the path they've been given. They start to suspect there are other ways to live.

I think about Steve Jobs, for instance. Would he have built Apple if he'd grown up without knowing he was adopted? There's no way to know. Pretty sure plenty of other things shaped him. But I wonder how many of the things that unsettle us also make us question what everyone else takes for granted.

I'm hardly outside all this. I still hate studying for exams. I put aside things I want to build because I don't want to fail or disappoint my dad. I try to save as much time as I can for what I love, but I feel that pull too.

Perhaps this is why “I haven't found my passion yet” is such a common answer. We expect to find something that tells us what to do next.

People make passion sound like a shiny object on a supermarket shelf. Keep looking, and eventually you'll spot yours.

I'm not sure that's how it happens.

A lot of my urge to build comes from seeing something someone else has made. It could be a product, a film, or a strange little project. I get excited. Then, at some point, I start wondering whether I could make something like it.

*George Lucas was deeply influenced by experimental films, including Arthur Lipsett's short films. He made small films himself long before Star Wars.*

That is the part I find interesting. Someone enjoys something, then starts wondering about making it. What makes them cross over? Why does watching something or someone give one person the urge to try, while another is happy to just keep watching?

I don't know. But I think trying can change what you want.

At first, you barely know what you're doing. The thing you make, looks really bad compared to what it is in your head. But because, some small part of it is still interesting, you keep going.

You get a little better. You begin to notice stuff you couldn't see before. Those details give you more to try. After a while, you may care about the work far more than you expected to.

By then, you might call it passion. You didn't necessarily know that when you started. You just wanted to see if you could do it.

This won't happen with everything. You might try making a film and find out that you prefer watching films.

But if you're waiting to be sure you love making films before you make one, what are you basing that certainty on?

# Making something bad

There's an awkward part to all this. It's much easier to enjoy someone else's work than to be bad at your own.

The film was sick. The music made you feel exactly what it was supposed to. The app seemed so beautiful. Then you try making something, and all you can think is, this is shit.

> A friend of mine really liked *The Odyssey*. He seemed so inspired by it that I asked what was stopping him from making the next one.
>
> He said he couldn't. He didn't have what Christopher Nolan had.
>
> I suggested starting with something small. People recreate scenes from animes all the time. Why not make a short clip? But he didn't seem interested. He was already sure his version would be bad.

I think a lot of people would rather leave the idea alone than make something that disappoints them.

I understand some of that. When you love a piece of work, you're seeing what someone managed to make after years of effort. You can feel how much went into it. Your first attempt is unlikely to give you that feeling.

J.K. Rowling spent five years writing the first Harry Potter book. Even after she'd finished, it took another year to find a publisher, twelve publishers turned it down. We only got to read that book because she kept going through years of writing and rejection.

So how do you build a culture where people keep trying? Where making something bad is a reason to have another go, rather than a reason to stop?

# The people around you

I think a large part of the answer is other people.

I've started studying so many times just because my roommate was studying. I look at him, think, “I'm going to fail,” and open my notes.

If that can get me to do something I don't even like, what would happen if the people around me were always making things?

I imagine a room where someone is editing a film and someone else is building an app. In the corner, there's a half made robot, whole desk being messy with parts of it.

It would be easier to begin before you knew what you wanted the whole thing to become.

There's another thing that seeing people work might help with. When people talk about finding something they love, they sometimes make it sound as if everything after that will be easy. Find the shiny object and you're sorted.

That hasn't been my experience.

Say you want to build robots. You're excited about it. Then you run into electronics, mechanics, code, and all the other things the robot needs. You might hate mechanics. Being interested in the robot doesn't mean you'll enjoy every subject involved in making it work.

I do this too. I want building my own thing to be fun every minute.

Then there are cold emails to send. People to talk to who aren't interested. Rejections. Weeks spent changing something and getting nowhere. Sometimes I spend more time on the parts I hate than on the building I wanted to do.

But when a few things finally work, I can step back and see what they're adding up to. That's when the effort feels worth it.

Does someone need to be especially ambitious to go through all this?

I'm starting to think we already do it in plenty of other parts of life. If you want to get better at talking to girls, you have to talk to them and risk being rejected. If you want new friends, you have to meet people and find out who you get along with.

Most people I've spoken to seem to understand this. They know it can be awkward. They do it because having the relationship is worth getting through the awkward part.

I wish we'd think about work in a similar way. You can't figure out who you'll become friends with by avoiding every conversation. It's hard to know what work you'll care about if you never get the chance to try it.

People should have those chances. They shouldn't need a huge ambition before they're allowed to explore an interest. It would help to be around others who were doing the same.

Some might find something they want to spend years on. Others might try it and move on. Some might find something they want to spend years on. Others might try it and move on. Either way, they'll know a little more about what they enjoy.

Most people may never want to change the world. I'd still like them to have a chance to discover something they enjoy doing in it.

Shrit

*I'm still figuring this out. I might read this a year from now and think differently. I'm learning, so don't take every work by heart :)*
`,
  },
  {
    title: "Making ur own GPT",
    description:
      "Building a small GPT from scratch using transformers, training on personal data, and optimizing it step by step.",
    date: "2026-05-21T12:00:00.000Z",
    slug: { current: "making-ur-own-gpt" },
    cover: "/covers/making-ur-own-gpt.jpg",
    coverCredit: "The Wind Rises (2013), Studio Ghibli",
    tags: [{ name: "AI", slug: { current: "ai" } }],
    markdown: `# How did it start?

my aim was to try recreating a simple GPT model without any API calls or anything, of course the latest models are insanely good they can search web, reason with themselves, we are gonna try creating a simple transformer on which models like openai, claude are based

I didn't have that much time / compute to do something that crazy so whatever you'll see is like a small miniature version I tried replicating on my small macbook (M2 Air 8gb variant)

alright I started by watching Andrej Karpathy's this video https://youtu.be/kCc8FmEb1nY and to be frank this article won't be possible without this video, half of the things i'll talk about are things i learned from this video or the research papers he mentioned

I'm gonna tell main crux of the video and how i enhanced it, if you want a full video watch Karapathy's video, he has explained very nicely there

ShritGPT Github Repo: https://github.com/Shrit1401/ShritGPT

# Data Collection

anyways before we begin i scraped all of my https://shrit.substack.com/ substack posts which I have been for two years and anything else I had on the internet, in the initial attempt when I fully trained the model the responses were something like

\`\`\`text
Me: who is shrit
ShritGPT: is study newsletter building so for properly not insane more study ships so intell and easy something cooking and hard problem. is hard problem. good problem dumb. one outreach is
\`\`\`

which if u think is pretty cool that it can form words which are actually not in the training data, but it's really really wrong so I had go and add small section such as dm answers for tokens to more about me more easily

![Screenshot 2026-05-20 at 12.50.09 PM](/research/making-ur-own-gpt/Screenshot_2026-05-20_at_12.50.09_PM.webp)

i personally don't like to use much filler words when talking to someone on text, if u want u can add filler words

I had roughly \`1000029\` characters in my data, i recommend something around 1-1.2million characters to have as a data

# Interpreting the data

we can't really put so much text data files in the model and be like predict next token, we have to encode strings to make it into simple numbers so it's easy to read

## Encoding / Decoding

we need method to encode and decode our data, openai using https://github.com/openai/tiktoken this library to encode & decode, for us simply doing this will work since we have very small data

![Screenshot 2026-05-20 at 1.56.27 PM](/research/making-ur-own-gpt/Screenshot_2026-05-20_at_1.56.27_PM.png)

## Data Loading

After splitting 90% of data for training we want our model to predict the next character, in the world of transformers we call them **token,** we wanted something to test and train our data so we try to train the model with the possible targets of the token

![Screenshot 2026-05-20 at 2.01.23 PM](/research/making-ur-own-gpt/Screenshot_2026-05-20_at_2.01.23_PM.webp)

# Training The Model (Bigram Language Model)

In order to train our data we want model to look at previous values as well, in most simplest form Bigram Language Model, it looks at the previous token and try to generate the next token

it takes input in something known as BTC - **Batch, Time, Channel,** and output in logits(raw scores from neural network) and loss(deviation with mode prediction and value, it updates model weights)

this model is actually logic for how character sequences are predicted

\`\`\`python
self.token_embedding_table = nn.Embedding(vocab_size, vocab_size)
\`\`\`

We are using \`AdamW\` as training loop for the model, calculating train loss and val loss, more closer these both values more better

**Note:** with Bigram model even though we take all the previous tokens to in our memory, only the last token is used to predict the next, this is inefficient

this is our basic and simplest way to make a transformer, however if u run this you'll be nowhere close to the output, you'll still get some gibberish

we're on theory done with the model, but the model isn't that powerful to produce some nice output, so we're gonna try making it more optimized so as to see some results

# Self Attention

we want our model to utilize our memory of tokens, with our model we will want to use all our tokens to give as much information as possible, so self attention allows us to talk to diffrent tokens

**so how do we do it?**

we want tokens to prevent looking at the future so we usually use a triangular mask to hide any future data

1. Every token at every position produces two vectors, key and pair
2. we dot product of one query and key of all others
3. By Applying softmax function we calculate the weighted sum which is much better than just finding the average

then we divide it by root of head size (dk), this is called **scaled attention** it's a important normalization which has to be done

$$
\\mathrm{Attention}(Q, K, V) = \\mathrm{softmax}\\left(\\frac{QK^{T}}{\\sqrt{d_k}}\\right)V
$$

these values are known as weights, one of another crucial aspects of our model. we calculate attention in our \`Head\` class (forward function)

you'll see train loss an value loss to be more less, that's an imporvement there.

# Multi Head Attention

mutlihead attention is basically multiple self attention working in parallel to provide more compute and better results we it in \`MultiHeadAttention\`

after implementing this, you'll again see train value and loss value reducing

# Feed Forward

$$
\\mathrm{FFN}(x) = \\mathrm{ReLU}(xW_1 + b_1)W_2 + b_2
$$

from experiment we usually find x to be in mutlitple of 4

in simple words we have given data to a token, we want to give time for every token to think, we're giving enough compute to each token so they have enough time to interact with each other

\`\`\`python
self.net = nn.Sequential(
    nn.Linear(n_embd, 4 * n_embd),
    nn.ReLU(),
    nn.Linear(4 * n_embd, n_embd),
    nn.Dropout(dropout),
)
\`\`\`

# Residual Dropout

It's a regularization technique where model shuts off a subset of neurons, the model is prevented from relying too heavily on any specific path, which helps to mitigate **overfitting** when the model is scaled up

Awesome our basic system to make a basic system optimized pipelin for the is done, it looks something like this

![Architecture diagram](/research/making-ur-own-gpt/image.webp)

# Scaling Up

up until now you'll be probably be working with very small set of data, now let's train the full data I had macbook air m2 8gb so my settings were

\`\`\`python
batch_size = 6
grad_accum_steps = 2
block_size = 384
max_iters = 25000
finetune_iters = 8000
eval_interval = 250
learning_rate = 3e-4
finetune_lr = 8e-5
eval_iters = 50
n_embd = 384
n_head = 6
n_layer = 6
dropout = 0.1
max_new_tokens = 200
temperature = 0.5
top_k = 25
\`\`\`

it took roughly 30 minute and the output was pretty good there were lot of discrepancies but i could see the things being worked on.

# Optimizing the model

it works well but we can optimize and show the text more nicely

## Fine Tuning

I am basically trying to polish the mode, I tried to decay learning rate to slowly, instead of going straight zero like main model

![Fine tuning learning rate decay](/research/making-ur-own-gpt/image-1.png)

## Temperature & K

After training, the model does not output one fixed next character. It outputs **logits** — raw scores for every character in the vocab. on a conversational model it often feels **too random** (weird jumps) or **too repetitive** (same phrases looping).

I added two knobs on top of that: **temperature** and **top-k**.

### Temperature

Temperature scales logits before softmax:

\`\`\`python
logits = logits / max(temperature, 1e-8)
probs = F.softmax(logits, dim=-1)
idx_next = torch.multinomial(probs, num_samples=1)
\`\`\`

- **Lower temperature** (e.g. \`0.5\`) → sharper distribution → model sticks to high-probability chars → more **focused / conservative** replies.
- **Higher temperature** (e.g. \`1.0+\`) → flatter distribution → more **creative / chaotic** text.

### Top k

Even after temperature, the tail of the distribution can still contain thousands of low-probability characters (typos, random symbols). **Top-k** fixes that by only keeping the **k highest logits** and zeroing everything else before softmax:

\`\`\`python
v, _ = torch.topk(logits, k)
logits = logits.masked_fill(logits < v[-1], float("-inf"))
\`\`\`

So you only sample from the **top 25** (my default) most likely next characters. That cuts a lot of garbage without killing variety completely.

## Checkpoint & Point Loss

![Screenshot 2026-05-21 at 11.28.24 AM](/research/making-ur-own-gpt/Screenshot_2026-05-21_at_11.28.24_AM.webp)

The Final model took ~270 minutes to train & finetune, it was really hard for me, plus if i wanted to keep talking to model with this model i have to wait for another 270min, instead of that I added checkpoints which will save the weights, and started logging the loss with time to generate graphs

## Web UI

Training in the terminal is fine, but i wanted to make the user experience much better, so a simple api endpoint and a html file by claude made this

![Screenshot 2026-05-21 at 11.46.24 AM](/research/making-ur-own-gpt/Screenshot_2026-05-21_at_11.46.24_AM.webp)

### API Endpoints

Request Body

\`\`\`json
{
  "message": "who is shrit",
  "history": [{ "role": "user", "content": "hey" }, { "role": "assistant", "content": "yo" }],
  "temperature": 0.5,
  "top_k": 25,
  "max_tokens": 180
}
\`\`\`

I added \`generate_stream()\` so each new character is **yielded** as it is sampled. Flask wraps that in **Server-Sent Events (SSE)**:

\`\`\`text
data: {"text": "i'm"}
data: {"text": " shrit"}
data: {"done": true}
\`\`\`

The frontend uses \`fetch\` + \`ReadableStream\`, parses \`data: {...}\` lines, and appends text to the bubble every few characters. If streaming 404s, it falls back to \`/api/chat\`.

After doing this changes, it took a whooping ~270 minutes for a full dataset compute in detail, but the results are still better.

# Conclusion

We tried creating a small GPT, if u want the full code go to this repo: https://github.com/Shrit1401/ShritGPT, ofcourse even though I smashed everything about myself as data it's still not upto the mark of a proper llm like OpenAI's GPT 3, bcz we had restrain the compute and data, the model base will stay the same, to scale we might add more Notes to compute

![Screenshot 2026-05-21 at 11.53.01 AM](/research/making-ur-own-gpt/Screenshot_2026-05-21_at_11.53.01_AM.webp)

The text is producing is not propr he doesn't know anything apart from me and all my details, not even proper english. It was really fun project honestly, a very nice way to know how llms respond

# Sources

Attention is All u Need: [https://arxiv.org/abs/1706.03762](https://arxiv.org/abs/1706.03762)

Language Models are Few-Shot Learners: [https://arxiv.org/abs/2005.14165](https://arxiv.org/abs/2005.14165)

Deep Residual Learning for Image Recognition: [https://arxiv.org/abs/1512.03385](https://arxiv.org/abs/1512.03385)

YT Video: [https://youtu.be/kCc8FmEb1nY](https://youtu.be/kCc8FmEb1nY)
`,
  },
  {
    title: "Homeschooling",
    description: "What If You Didn’t Have to Go to School?",
    date: "2025-07-23T18:21:42.540Z",
    slug: { current: "homeschooling" },
    cover: "/covers/homeschooling.jpg",
    coverCredit: "Whisper of the Heart (1995), Studio Ghibli",
    tags: [{ name: "Research", slug: { current: "research" } }],
    markdown: `# Tl;dr (too long didn’t read)

- Homeschooling is growing in India but still rare and under the radar.
- No clear laws — you’re free till class 8, and NIOS works for 9–12.
- Most follow CBSE without questioning it, but it’s not the only way.
- With focus, you can finish school syllabus fast and learn way more.
- Best for parents who are hands-on and want their kid to explore beyond textbooks.

# Introduction

Homeschooling is still a new concept, especially in places like Asia where it’s not very common. I got interested in it because sometimes I feel that if school never had deadlines and COVID had lasted forever, my life would have taken a very different path.

if you want to know more about me [click here](https://x.com/Shrit1401/status/1931028826064089443)

Homeschooling simply means skipping traditional school and learning from home instead.

Parents usually homeschool their kids because of things like illness, AIDS, bullying, or safety issues like crime and theft.

But here, I want to look at homeschooling from a different point of view.

# Why Homeschooling is cool

Imagine what happened to education during COVID — almost everything went online. I was in 8th grade back then, and instead of studying, I used to spend my time making games that no one ever played. I’m here today mostly because one random day, I just thought it would be fun to try building things.

What if I had that kind of freedom every single day, all year long? That would’ve been so fun. But instead, I had to keep studying like always.

What if I could just stay at home and learn things like coding, finance, and how to talk to people, instead of the usual subjects like physics, chemistry, and maths?

# why homeschooling helps? in india

### then shrit if you won’t study, how will you get into college?

This is the kind of question a typical Indian parent might ask.

In the end, it mostly depends on what the parents want for their child. Do they want their kid to explore, build things, and learn about what’s really happening in the world right now? Or do they just want to follow the traditional CBSE path? Honestly, if you just sit and focus, you can finish that whole syllabus till 11th in around 4 to 6 months.

If we look a bit into the history of schooling, we’ll see that the current system comes from the colonial era. It was mainly designed to produce clerks and middlemen, not creative thinkers or innovators.

[source](https://nishani.in/the-indian-education-system-a-colonial-relic-in-need-of-urgent-reform/?utm_source=chatgpt.com)

You can change all of this by simply taking charge and choosing homeschooling.

You don’t need to fix the whole system, you can just do it for yourself, and that’s such a cool idea.

## surveys?

I got into many homeschool groups in facebook

![Screenshot 2025-07-22 at 1.14.30 PM.png](https://i.postimg.cc/gkrnV0CM/Screenshot-2025-07-22-at-1-14-30-PM.png)

I have been active in these groups more than 6 months, and have conducted many experiments

somethings I got to know

![image.png](https://i.postimg.cc/dQ5hZCxk/image.png)

Many students from classes 8 to 12 are currently homeschooling, which means their middle and high school years are happening outside traditional schools.

- August and March are the most active months for homeschooling, as shown by Google Trends
- December usually has the least activity
- Homeschooling is still seen as something fancy, and most people don’t talk about it much

# How To Set Homeschooling In India?

India doesn’t have a clear law that says homeschooling is allowed or banned — so it’s not really a yes or a no.

From what I’ve found in my research:

**For classes 1 to 8,** you can pretty much do your own thing. Kids can self-learn at home, and you don’t need to report to any official board.

Still, I’d suggest keeping some kind of report card or basic record of what your child is learning. No one usually asks for it, but if I were homeschooling my own child, I’d definitely keep one just in case.

**From class 9 to 12,** there’s a government body called **NIOS (National Institute of Open Schooling)**.

You can check out their website [here](https://nios.ac.in/).

_Some of my friends who didn’t score well in their CBSE 12th boards took the NIOS route and ended up doing much better._

With NIOS, you’ll have to do a few extra things like show up for practicals and exams. So yeah, you’ll need to study those specific chapters too.

And if my kid follows my subjects, I’ll probably be able to guide him easily through all of it.

# Problems someone can solve

While I was doing my research, I came across a bunch of problems that could actually turn into really good startup ideas. If you’re into building something, feel free to take any of these and run with them.

- parents trying to look for books or raw materials

![image.png](https://i.postimg.cc/1X34YRf3/image-1.png)

- A study buddy for each kid, so learning feels less boring and more fun. Could also include games and silly activities to keep them excited.
- some initatives for
- Choosing a good curriculum is hard, there are too many options, and most of them feel dull. Parents often don’t know which one to pick.
- A lot of people want to start homeschooling but don’t really know how to set it up or where to begin. It all feels a bit confusing.

this is something i noticed you can find many more problems try to find more of them, problems surely do exist in here

FYI

Parents aren’t always open to talking, so reaching out and having proper conversations with them can be pretty hard.

# Conclusion

Homeschooling feels like something that works best for parents who are a bit bold and really know what they are doing. Maybe parents who are teachers or principals themselves can handle it more smoothly.

But if you are someone who barely has time, especially with a full-time 9 to 5 job and maybe extra work too, it is probably better to let a school take care of your child’s education.

Also, teaching kids is not easy, it takes a lot of patience.

If you know you get angry or frustrated quickly, it’s probably better not to homeschool your kids yourself.
`,
  },
];

export function getAllResearch(): Research[] {
  return researchPosts;
}

export function getResearchBySlug(slug: string): Research | undefined {
  return researchPosts.find((r) => r.slug.current === slug);
}

export function getAdjacentResearchBySlug(slug: string): {
  previous: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
} {
  const index = researchPosts.findIndex((r) => r.slug.current === slug);
  if (index === -1) return { previous: null, next: null };

  const previous =
    index < researchPosts.length - 1
      ? { slug: researchPosts[index + 1].slug.current, title: researchPosts[index + 1].title }
      : null;
  const next =
    index > 0
      ? { slug: researchPosts[index - 1].slug.current, title: researchPosts[index - 1].title }
      : null;

  return { previous, next };
}

export function getResearchByTag(tagSlug: string): {
  research: Research[];
  tagName: string | null;
} {
  const matching = researchPosts.filter((r) =>
    r.tags?.some((t) => t.slug.current === tagSlug),
  );
  const tagName = matching.length > 0
    ? matching[0].tags?.find((t) => t.slug.current === tagSlug)?.name ?? null
    : null;
  return { research: matching, tagName };
}
