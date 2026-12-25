# Frutero Platform

The shared platform behind the Frutero ecosystem: one account per person and one API used by several products. Frutero Club, a member magazine, is the first product built on it.

## Platform and products

**Platform**:
The shared API and database that every Frutero product uses.
_Avoid_: Backend, core, Budi API

**Product**:
An application people use on top of the Platform: Frutero Club, Budi or AgentCamp.
_Avoid_: App, client, tenant

## People

**Person**:
A human being with an account on the Platform. One Person has one account across all Products.
_Avoid_: User, account, profile

**Member**:
A Builder an Editor admitted to Frutero Club. Only a Builder can become a Member, but membership is granted on its own, not earned by publishing a Project.
_Avoid_: Subscriber, user

**Reader**:
Anyone who reads the magazine, with or without an account.
_Avoid_: Visitor, audience, user

**Editor**:
A Person who holds the Frutero Club role to review Projects and publish Issues. Other Products define their own roles.
_Avoid_: Admin, moderator

## Frutero Club

**Issue**:
One dated publication of the magazine (Spanish: edición). It is a draft until an Editor publishes it. Published Issues stay editable: Editors can change them and unpublish any of their Articles.
_Avoid_: Edition, post, newsletter

**Daily Issue**:
A public Issue with news and updates (Spanish: edición diaria).
_Avoid_: Daily edition, news post

**Article**:
One piece inside an Issue (Spanish: nota). An Issue has many Articles in a set order, and the first is the lead. Each Article belongs to exactly one Issue. An Article can feature Projects.
_Avoid_: Story, post, piece

**Author**:
The Person who wrote an Article. An Article drafted by an agent has no Author: the Newsroom signs it.
_Avoid_: Writer, contributor

**Newsroom**:
The byline for Articles an agent drafted and an Editor approved (Spanish: Redacción Frutero Club). The approving Editor is recorded.
_Avoid_: Bot, AI author, staff

**Members Issue**:
The weekly Issue about Members (Spanish: Edición de Miembros). Anyone can read it.
_Avoid_: Members edition, weekly issue, premium issue

**Project**:
Something a Builder built, submitted for review. It is public only after an Editor approves it; a rejected Project carries the reason and can be resubmitted. Review is an entry gate, not content moderation: after approval the Builder changes the Project at any time without a new review, and an Editor can unpublish it.
_Avoid_: Submission, entry, listing

**Builder**:
A Person whose Builder Profile an Editor approved. A Person registers as a Builder by submitting a Builder Profile, which is the first step to submit a Project. Being a Builder does not make a Person a Member. A Project has one Builder.
_Avoid_: Maker, owner, creator, author

**Builder Profile**:
The public page of a Builder, approved by an Editor on its own. It does not need a Project to be public. A rejected Builder Profile carries the reason and can be resubmitted. After approval the Builder changes it at any time without a new review, and an Editor can unpublish it.
_Avoid_: Profile (alone), account, portfolio

**Builder Directory**:
The public list of approved Builder Profiles and approved Projects. Members carry a Member badge.
_Avoid_: Showcase, gallery

**Reputation**:
A record of the skills a Person has shown through real work.
_Avoid_: Score, karma, points

## Budi

**Budi Workspace**:
A cloud computer that keeps a Person's files and runs their agent.
_Avoid_: Sandbox, VM, container

**Budi Agent**:
The agent that looks for jobs and prepares applications.
_Avoid_: Bot, assistant

**Budi Engine**:
The tools and instructions the Budi Agent runs on.
_Avoid_: Framework, runtime
