# BESS grid connection in Victoria

## hook {lead=0}
[#hook] A big battery can be fully built [#wait] and still wait to be switched on. [#why] The hold up is often *grid connection*. [#learn] Here is how it works in Victoria.

## who {chapter="Who does what"}
Three groups are involved. [#vicgrid] Since November 2025, *VicGrid* runs Victoria's transmission connection process. [#ausnet] *AusNet* owns most of the lines and builds the physical connection. [#aemo] *{AEMO|A, E, M, O}*, the market operator, reviews the standards and registers the plant.

## steps {chapter="The main stages"}
There are six main stages. [#s1] *Enquiry*: you ask where and how you can connect. [#s2] *Application*: you send your design and models. [#s3] *Contract*: the network makes an offer, and you sign. [#s4] *Construction*. [#s5] *Registration* with {AEMO|A, E, M, O}. [#s6] *Commissioning*, tested step by step at hold points.

## gps {chapter="Performance standards"}
During the application, you agree [#gps] *generator performance standards*, or {GPS|G, P, S}. [#promise] They are a promise about how your plant behaves on the grid. [#rules] They come from schedule {S5.2.5|five point two point five} of the National Electricity Rules, [#sixteen] which has *16* technical clauses.

## clauses {chapter="Three clauses to know"}
Three clauses come up again and again. [#q] *Reactive power*: the battery helps hold the voltage steady. [#frt] *Ride through*: it stays online through a fault instead of tripping. [#p] *Active power control*: it follows the output target it is sent.

## levels {chapter="Three levels"}
Each clause has three levels. [#auto] The *automatic* standard: meet it, and the network cannot refuse you on that point. [#min] The *minimum* standard: the lowest level allowed. [#neg] Many projects agree a *negotiated* level between the two, [#advice] with advice from {AEMO|A, E, M, O}.

## models {chapter="Models"}
To prove it, you build computer models of the plant. [#rms] *{RMS|R, M, S}* models in {PSS/E|P, S, S, E} show the slower system behaviour. [#emt] *{EMT|E, M, T}* models in {PSCAD|P, S, C, A, D} show fast events in fine detail. [#match] Both must match the real equipment.

## r1r2 {chapter="R1 and R2"}
The model data comes in two final packages. [#r1] *{R1|R one}* goes in at least three months before commissioning. [#test] Then the plant is tested on the real grid. [#r2] *{R2|R two}*, the validated models, is due within three months of the final tests.

## work {chapter="The engineer's work"}
So the grid connection engineer's work looks like this. [#study] Run studies and fix the cases that fail. [#report] Write the compliance report, clause by clause. [#talk] Answer questions from VicGrid, from AusNet, and from {AEMO|A, E, M, O}. [#site] Plan and witness the commissioning tests.

## trend {chapter="Grid forming"}
One trend to watch is *grid forming* inverters. [#gfm] They set voltage and frequency themselves, instead of following the grid. [#vic] Victoria's Terang and Koorangie batteries use them.

## sum {hold=2.5 chapter="Summary"}
[#sum] Grid connection turns a built battery into a running one. [#learn2] Learn the six stages, the {GPS|G, P, S} clauses, and both kinds of model.
