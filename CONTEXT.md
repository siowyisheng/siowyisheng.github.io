# Yi Sheng Siow — Portfolio

A portfolio of the things Yi Sheng Siow has made and done. Edited from a phone or desktop browser. Sibling to the blog at `/blog/`.

## Language

**Project**:
One thing shown on the portfolio, with a title, a Blurb and a Date, and optionally an image and a Trailer. Every Project is of exactly one Kind.
_Avoid_: work, item, entry, card (a card is how a Project is displayed, not the Project itself)

**Kind**:
Whether a Project is Software or an Experience. Each Kind has its own tab.

**Software**:
A Project that is a piece of software Yi Sheng built or contributed to. It always has a Role.
_Avoid_: app, build, tool

**Experience**:
A Project that is something Yi Sheng did rather than built, such as a talk, a job or running a game. It has a Scale and never has a Role.
_Avoid_: event, job

**Role**:
Yi Sheng's relationship to a piece of Software: **built** (Yi Sheng made it) or **contributed** (someone else's Software that Yi Sheng helped with).

**Role Detail**:
What Yi Sheng's contribution to a piece of Software was. Only used when the Role is contributed. Shown on the Project's page, not its card.

**Scale**:
How big an Experience was. One of three sizes: **Small** (a single event or a few days, e.g. a talk or a one-shot as GM), **Medium** (weeks to months), **Large** (a year or more, e.g. a three-year audit job).

**Trailer**:
An optional silent video clip of at most 21 seconds showing a Project.
_Avoid_: video, demo, preview

**Blurb**:
One line about a Project (about 25 words). The only text on a Project's card.
_Avoid_: summary, description

**Write-up**:
An optional longer piece about a piece of Software, shown on its page.
_Avoid_: case study, article

**Detail**:
An optional short piece (up to about 80 words) about an Experience, shown on its page. Experiences have a Detail, never a Write-up.

**Page**:
A Project's own page. A Project has one only if it has a Write-up, Role Detail or Detail; otherwise its card does not open anything.

**Date**:
The year that places a Project in time, optionally marked with a Timing. Projects are ordered by Date, newest first, whatever their Timing.

**Timing**:
How a Date should be read: **at** (the default; shown as just the year), **from** (ongoing since then; "From 2024") or **until** (ended then; "Until 2022").
_Avoid_: start date, end date (a Project has only one Date)

**Draft**:
A Project that is saved but not visible to visitors.
_Avoid_: unpublished, hidden

## Relationships

- A **Project** has exactly one **Kind**.
- A **Software** Project has exactly one **Role**, and a **Role Detail** only if that Role is contributed.
- An **Experience** has exactly one **Scale**, and at most one **Detail**.
- A **Project** has exactly one **Date** with exactly one **Timing**.
