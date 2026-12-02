# Yi Sheng Siow — Portfolio

A portfolio of the things Yi Sheng Siow has made and done. Edited from a phone or desktop browser. Sibling to the blog at `/blog/`.

## Language

**Project**:
One thing shown on the portfolio, with a title, a blurb and a date, and optionally an image, a Trailer and a Write-up. Every Project is of exactly one Kind.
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
What Yi Sheng's contribution to a piece of Software was. Only used when the Role is contributed.

**Scale**:
How big an Experience was. One of three sizes: **Small** (a single event or a few days, e.g. a talk or a one-shot as GM), **Medium** (weeks to months), **Large** (a year or more, e.g. a three-year audit job).

**Trailer**:
An optional silent video clip of at most 21 seconds showing a Project.
_Avoid_: video, demo, preview

**Write-up**:
An optional longer piece about a Project, on its own page. A Project with no Write-up has no page of its own.
_Avoid_: case study, details page

**Draft**:
A Project that is saved but not visible to visitors.
_Avoid_: unpublished, hidden

## Relationships

- A **Project** has exactly one **Kind**.
- A **Software** Project has exactly one **Role**, and a **Role Detail** only if that Role is contributed.
- An **Experience** has exactly one **Scale**.
